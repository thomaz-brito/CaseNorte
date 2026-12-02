# PayLaw data collection from the CNJ national judicial gazette API (DJEN). Designed from djen_probe.ps1 results (2026-12-02):
# - full-text search works (texto=...), so sentences are found by their own wording, with no list of companies chosen upfront;
# - class/document filters are ignored by the API, so Juizado Especial sentences are selected here, on the client;
# - pages of up to 500 items work; ~17 quick calls trigger HTTP 429, so calls are paced and 429 waits and retries;
# - numeroProcesso returns a process's full communication history (used for time to sentence and to payment).
# Sample: all 27 state courts x 1 random business day per month over the last 12 months (fixed seed, reproducible).
# Phase A: per court-day, communications containing "9.099" (the Small Claims Act, cited in almost every Juizado sentence),
#          "JULGO" (any judgment) and "ACORDO" (settlements); keeps Juizado sentences with a head and the operative part.
# Phase B: for a random sample of 500 winning sentences from the oldest 4 months, the full history of the process
#          (looking for res judicata, enforcement, deposit, release of funds = when the money is paid).
# The API only answers Brazilian IP addresses. Windows PowerShell 5.1+. Resumable: run it again and it continues.
# Usage: powershell -ExecutionPolicy Bypass -File .\djen_collect.ps1     (about 1 hour; output: djen_paylaw.zip)
param([int]$Months = 12, [int]$TimelineSample = 500)

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$base = 'https://comunicaapi.pje.jus.br/api/v1/comunicacao'
$dir = Join-Path (Get-Location) 'djen_paylaw'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$fSent = Join-Path $dir 'sentences.jsonl'
$fCand = Join-Path $dir 'candidates.csv'
$fTime = Join-Path $dir 'timelines.jsonl'
$fDone = Join-Path $dir 'done.txt'
$fLog = Join-Path $dir 'log.txt'
$utf8 = New-Object Text.UTF8Encoding($false)
$done = @{}
if (Test-Path $fDone) { Get-Content $fDone | ForEach-Object { $done[$_] = $true } }

$courts = 'TJAC', 'TJAL', 'TJAM', 'TJAP', 'TJBA', 'TJCE', 'TJDFT', 'TJES', 'TJGO', 'TJMA', 'TJMG', 'TJMS', 'TJMT', 'TJPA',
          'TJPB', 'TJPE', 'TJPI', 'TJPR', 'TJRJ', 'TJRN', 'TJRO', 'TJRR', 'TJRS', 'TJSC', 'TJSE', 'TJSP', 'TJTO'
# query term -> max pages of 200
$queries = [ordered]@{ '9.099' = 2; 'JULGO' = 1; 'ACORDO' = 1 }   # keeps the zip around 20 MB
$PageSize = 200

function Log($m) { $l = "{0} {1}" -f (Get-Date -Format 'HH:mm:ss'), $m; Write-Host $l; [IO.File]::AppendAllText($fLog, $l + "`r`n", $utf8) }
function Append($path, $line) { [IO.File]::AppendAllText($path, $line + "`n", $utf8) }

$script:last = [DateTime]::MinValue
function Call($params) {
  $qs = ($params.GetEnumerator() | ForEach-Object { "$($_.Key)=$([uri]::EscapeDataString([string]$_.Value))" }) -join '&'
  $wait = 20
  for ($try = 1; $try -le 8; $try++) {
    $gap = 1100 - ((Get-Date) - $script:last).TotalMilliseconds   # at most ~1 call per 1.1 s
    if ($gap -gt 0) { Start-Sleep -Milliseconds ([int]$gap) }
    $script:last = Get-Date
    try { return Invoke-RestMethod -Uri "$base`?$qs" -TimeoutSec 120 }
    catch {
      $msg = $_.Exception.Message
      if ($msg -match '\(400\)|\(404\)') { Log "  rejected ($msg): $qs"; return $null }
      Log "  $msg -> waiting $wait s"; Start-Sleep -Seconds $wait; $wait = [Math]::Min($wait * 2, 300)
    }
  }
  Log "  gave up: $qs"; return $null
}

function Clean($html) {
  if (-not $html) { return '' }
  $t = [System.Net.WebUtility]::HtmlDecode(($html -replace '<[^>]+>', ' '))
  return ($t -replace '\s+', ' ').Trim()
}

# head of the decision (what the case is about) + the operative part around the last "JULGO"/"HOMOLOGO"
function Excerpt($t) {
  if ($t.Length -le 2400) { return $t }
  $m = [regex]::Matches($t, 'JULGO|Julgo|HOMOLOGO|Homologo')
  $i = $(if ($m.Count -gt 0) { $m[$m.Count - 1].Index } else { $t.Length - 1500 })
  $from = [Math]::Max(500, $i - 300)
  $to = [Math]::Min($t.Length, $i + 1300)
  return $t.Substring(0, 500) + ' [...] ' + $t.Substring($from, $to - $from)
}

# one random business day per month, fixed seed
$rng = New-Object System.Random 2035
$today = (Get-Date).Date
$days = @()
for ($k = $Months; $k -ge 1; $k--) {
  $m0 = (New-Object DateTime $today.Year, $today.Month, 1).AddMonths(-$k)
  $n = [DateTime]::DaysInMonth($m0.Year, $m0.Month)
  do { $d = $m0.AddDays($rng.Next(0, $n)) } while ($d.DayOfWeek -eq 'Saturday' -or $d.DayOfWeek -eq 'Sunday')
  $days += $d
}
$oldest = $days[0..3] | ForEach-Object { $_.ToString('yyyy-MM-dd') }
Log "Days sampled: $(($days | ForEach-Object { $_.ToString('yyyy-MM-dd') }) -join ', ')"

# ---------------- phase A ----------------
$total = $courts.Count * $days.Count; $i = 0
foreach ($day in $days) {
  $ds = $day.ToString('yyyy-MM-dd')
  foreach ($court in $courts) {
    $i++
    $key = "$court|$ds"
    if ($done[$key]) { continue }
    $seen = @{}; $kept = 0; $fetched = 0
    foreach ($term in $queries.Keys) {
      for ($page = 1; $page -le $queries[$term]; $page++) {
        $r = Call @{ siglaTribunal = $court; texto = $term; dataDisponibilizacaoInicio = $ds; dataDisponibilizacaoFim = $ds; pagina = $page; itensPorPagina = $PageSize }
        if (-not $r -or -not $r.items) { break }
        $items = @($r.items)
        foreach ($it in $items) {
          $fetched++
          if ($seen[[string]$it.id]) { continue }
          $seen[[string]$it.id] = $true
          if ($it.nomeClasse -notmatch 'JUIZADO') { continue }
          $t = Clean $it.texto
          if ($t -notmatch '(?i)JULGO|HOMOLOGO|CONDENO') { continue }
          $row = [ordered]@{
            id = $it.id; date = $it.data_disponibilizacao; court = $it.siglaTribunal; unit = $it.nomeOrgao; unitId = $it.idOrgao
            process = $it.numeroprocessocommascara; classCode = $it.codigoClasse; cls = $it.nomeClasse; doc = $it.tipoDocumento
            kind = $it.tipoComunicacao; term = $term
            parties = @($it.destinatarios | ForEach-Object { [ordered]@{ name = $_.nome; side = $_.polo } })
            lawyers = @($it.destinatarioadvogados).Count
            text = (Excerpt $t)
          }
          Append $fSent ($row | ConvertTo-Json -Depth 5 -Compress)
          $kept++
          if ($oldest -contains $ds -and $t -match '(?i)JULGO\s+(PARCIALMENTE\s+)?PROCEDENTE') { Append $fCand "$($it.numero_processo),$ds,$court" }
        }
        if ($items.Count -lt $PageSize) { break }
      }
    }
    Append $fDone $key; $done[$key] = $true
    Log ("[{0}/{1}] {2} {3}: {4} read, {5} Juizado sentences kept" -f $i, $total, $court, $ds, $fetched, $kept)
  }
}

# ---------------- phase B ----------------
if (Test-Path $fCand) {
  $cands = Get-Content $fCand | Sort-Object -Unique
  $rng2 = New-Object System.Random 2035
  $pick = $cands | Sort-Object { $rng2.Next() } | Select-Object -First $TimelineSample
  Log "Timelines: $(@($pick).Count) of $(@($cands).Count) winning sentences from the oldest months"
  $j = 0
  foreach ($c in $pick) {
    $j++
    $pn, $ds, $court = $c -split ','
    $key = "T|$pn"
    if ($done[$key]) { continue }
    $r = Call @{ numeroProcesso = $pn; pagina = 1; itensPorPagina = 200 }
    $events = @()
    if ($r -and $r.items) {
      foreach ($it in @($r.items)) {
        $t = Clean $it.texto
        $mm = [regex]::Match($t, '(?i)alvar|levantamento|dep.sito judicial|tr.nsito em julgado|cumprimento de senten|satisfa..o da obriga|art\.?\s*924|pagamento|penhora|SISBAJUD|bloqueio')
        $s0 = $(if ($mm.Success) { [Math]::Max(0, $mm.Index - 150) } else { 0 })
        $snip = $t.Substring($s0, [Math]::Min($(if ($mm.Success) { 450 } else { 200 }), $t.Length - $s0))
        $events += [ordered]@{ date = $it.data_disponibilizacao; kind = $it.tipoComunicacao; doc = $it.tipoDocumento; cls = $it.nomeClasse; unit = $it.nomeOrgao; hit = $(if ($mm.Success) { $mm.Value } else { '' }); text = $snip }
      }
    }
    Append $fTime ([ordered]@{ process = $pn; sentenceDate = $ds; court = $court; events = $events } | ConvertTo-Json -Depth 6 -Compress)
    Append $fDone $key; $done[$key] = $true
    if ($j % 25 -eq 0) { Log "  timelines $j/$(@($pick).Count)" }
  }
}

$zip = Join-Path (Get-Location) 'djen_paylaw.zip'
if (Test-Path $zip) { Remove-Item $zip }
Compress-Archive -Path (Join-Path $dir '*') -DestinationPath $zip
$mb = [Math]::Round((Get-Item $zip).Length / 1MB, 1)
Log "Done. Send this file ($mb MB): $zip"
