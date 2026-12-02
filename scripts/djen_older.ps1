# PayLaw follow-up collection: time from a WON small-claims ruling to payment, measured on OLDER rulings that have had
# time to be paid. The first sample (djen_collect.ps1) followed rulings from Dec 2025-May 2026 for at most 11 months, so
# only 22% were paid and the median had to be extrapolated. Here the rulings are from Jan 2024-Jun 2025.
# Phase 0: availability probe (does the national gazette have small-claims rulings for each month/court?).
# Phase A: 27 state courts x 2 random business days a month, Jan 2024-Jun 2025; rulings containing "PROCEDENTE";
#          keeps Juizado (class 436) rulings that grant the claim, with the head and operative part of the text.
# Phase B: a random sample of up to 3000 of them (balanced by month); full communication history of each process.
# The API only answers Brazilian IP addresses. Windows PowerShell 5.1+. Resumable: run it again and it continues.
# Usage: powershell -ExecutionPolicy Bypass -File .\djen_older.ps1     (about 1.5 hours; output: folder djen_antigos_enviar)
param([string]$From = '2024-01', [string]$To = '2025-06', [int]$PerMonth = 2, [int]$Sample = 3000)

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$base = 'https://comunicaapi.pje.jus.br/api/v1/comunicacao'
$dir = Join-Path (Get-Location) 'djen_antigos'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$fWon = Join-Path $dir 'won_rulings.jsonl'
$fTime = Join-Path $dir 'timelines_old.jsonl'
$fProbe = Join-Path $dir 'availability.csv'
$fDone = Join-Path $dir 'done.txt'
$fLog = Join-Path $dir 'log.txt'
$utf8 = New-Object Text.UTF8Encoding($false)
$done = @{}
if (Test-Path $fDone) { Get-Content $fDone | ForEach-Object { $done[$_] = $true } }

$courts = 'TJAC', 'TJAL', 'TJAM', 'TJAP', 'TJBA', 'TJCE', 'TJDFT', 'TJES', 'TJGO', 'TJMA', 'TJMG', 'TJMS', 'TJMT', 'TJPA',
          'TJPB', 'TJPE', 'TJPI', 'TJPR', 'TJRJ', 'TJRN', 'TJRO', 'TJRR', 'TJRS', 'TJSC', 'TJSE', 'TJSP', 'TJTO'
$PageSize = 500

function Log($m) { $l = "{0} {1}" -f (Get-Date -Format 'HH:mm:ss'), $m; Write-Host $l; [IO.File]::AppendAllText($fLog, $l + "`r`n", $utf8) }
function Append($path, $line) { [IO.File]::AppendAllText($path, $line + "`n", $utf8) }

$script:last = [DateTime]::MinValue
$script:gap = 600; $script:ok = 0
function Call($params) {
  $qs = ($params.GetEnumerator() | ForEach-Object { "$($_.Key)=$([uri]::EscapeDataString([string]$_.Value))" }) -join '&'
  $wait = 15
  for ($try = 1; $try -le 8; $try++) {
    $g = $script:gap - ((Get-Date) - $script:last).TotalMilliseconds
    if ($g -gt 0) { Start-Sleep -Milliseconds ([int]$g) }
    $script:last = Get-Date
    try {
      $r = Invoke-RestMethod -Uri "$base`?$qs" -TimeoutSec 120
      $script:ok++
      if ($script:ok % 40 -eq 0) { $script:gap = [Math]::Max(300, [int]($script:gap * 0.9)) }
      return $r
    }
    catch {
      $msg = $_.Exception.Message
      if ($msg -match '\(400\)|\(404\)') { Log "  rejected ($msg): $qs"; return $null }
      if ($msg -match '\(429\)') { $script:gap = [Math]::Min(5000, [int]($script:gap * 1.5)) }
      Log "  $msg -> waiting $wait s (pace now 1 call per $($script:gap) ms)"; Start-Sleep -Seconds $wait; $wait = [Math]::Min($wait * 2, 300)
    }
  }
  Log "  gave up: $qs"; return $null
}

function Clean($html) {
  if (-not $html) { return '' }
  $t = [System.Net.WebUtility]::HtmlDecode(($html -replace '<[^>]+>', ' '))
  return ($t -replace '\s+', ' ').Trim()
}

function Excerpt($t) {
  if ($t.Length -le 2400) { return $t }
  $m = [regex]::Matches($t, 'JULGO|Julgo')
  $i = $(if ($m.Count -gt 0) { $m[$m.Count - 1].Index } else { $t.Length - 1500 })
  $from = [Math]::Max(500, $i - 300)
  $to = [Math]::Min($t.Length, $i + 1300)
  return $t.Substring(0, 500) + ' [...] ' + $t.Substring($from, $to - $from)
}

# ---------------- sample of days ----------------
$rng = New-Object System.Random 2024
$m0 = [DateTime]::ParseExact($From + '-01', 'yyyy-MM-dd', $null)
$mEnd = [DateTime]::ParseExact($To + '-01', 'yyyy-MM-dd', $null)
$days = @()
while ($m0 -le $mEnd) {
  $n = [DateTime]::DaysInMonth($m0.Year, $m0.Month)
  $picked = @()
  while ($picked.Count -lt $PerMonth) {
    $d = $m0.AddDays($rng.Next(0, $n))
    if ($d.DayOfWeek -ne 'Saturday' -and $d.DayOfWeek -ne 'Sunday' -and $picked -notcontains $d) { $picked += $d }
  }
  $days += ($picked | Sort-Object)
  $m0 = $m0.AddMonths(1)
}
Log "Days sampled: $(($days | ForEach-Object { $_.ToString('yyyy-MM-dd') }) -join ', ')"

# ---------------- phase 0: availability ----------------
if (-not $done['probe']) {
  Append $fProbe 'date,court,count'
  for ($k = 0; $k -lt $days.Count; $k += $PerMonth * 3) {
    $ds = $days[$k].ToString('yyyy-MM-dd')
    foreach ($court in 'TJSP', 'TJRJ', 'TJMG', 'TJBA', 'TJRS') {
      $r = Call @{ siglaTribunal = $court; texto = 'PROCEDENTE'; dataDisponibilizacaoInicio = $ds; dataDisponibilizacaoFim = $ds; pagina = 1; itensPorPagina = 5 }
      $c = $(if ($r) { $r.count } else { 'error' })
      Append $fProbe "$ds,$court,$c"
      Log "probe $ds $court`: $c"
    }
  }
  Append $fDone 'probe'; $done['probe'] = $true
}

# ---------------- phase A: won rulings ----------------
$total = $courts.Count * $days.Count; $i = 0
foreach ($day in $days) {
  $ds = $day.ToString('yyyy-MM-dd')
  foreach ($court in $courts) {
    $i++
    $key = "$court|$ds"
    if ($done[$key]) { continue }
    $kept = 0; $fetched = 0
    for ($page = 1; $page -le 2; $page++) {
      $r = Call @{ siglaTribunal = $court; texto = 'PROCEDENTE'; dataDisponibilizacaoInicio = $ds; dataDisponibilizacaoFim = $ds; pagina = $page; itensPorPagina = $PageSize }
      if (-not $r -or -not $r.items) { break }
      $items = @($r.items)
      foreach ($it in $items) {
        $fetched++
        if ("$($it.codigoClasse)" -ne '436') { continue }
        $t = Clean $it.texto
        if ($t -notmatch '(?i)JULGO\s+(TOTALMENTE\s+|PARCIALMENTE\s+)?PROCEDENTE|PROCEDENTES?\s+(EM PARTE\s+)?OS\s+PEDIDOS') { continue }
        $row = [ordered]@{
          date = $it.data_disponibilizacao; court = $it.siglaTribunal; unitId = $it.idOrgao; process = $it.numero_processo
          parties = @($it.destinatarios | ForEach-Object { [ordered]@{ name = $_.nome; side = $_.polo } })
          text = (Excerpt $t)
        }
        Append $fWon ($row | ConvertTo-Json -Depth 5 -Compress)
        $kept++
      }
      if ($items.Count -lt $PageSize) { break }
    }
    Append $fDone $key; $done[$key] = $true
    Log ("[{0}/{1}] {2} {3}: {4} read, {5} won rulings kept" -f $i, $total, $court, $ds, $fetched, $kept)
  }
}

# ---------------- phase B: full history of a balanced sample ----------------
if (Test-Path $fWon) {
  $byMonth = @{}
  $seen = @{}
  Get-Content $fWon -Encoding UTF8 | ForEach-Object {
    $r = $_ | ConvertFrom-Json
    if ($seen[$r.process]) { return }
    $seen[$r.process] = $true
    $mo = ([string]$r.date).Substring(0, 7)
    if (-not $byMonth[$mo]) { $byMonth[$mo] = New-Object System.Collections.ArrayList }
    [void]$byMonth[$mo].Add("$($r.process),$($r.date),$($r.court)")
  }
  $perMonth = [Math]::Ceiling($Sample / [Math]::Max(1, $byMonth.Count))
  $rng2 = New-Object System.Random 2024
  $pick = @()
  foreach ($mo in ($byMonth.Keys | Sort-Object)) { $pick += ($byMonth[$mo] | Sort-Object { $rng2.Next() } | Select-Object -First $perMonth) }
  Log "Timelines: $($pick.Count) processes from $($byMonth.Count) months ($perMonth per month at most)"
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
        $hits = @([regex]::Matches($t, '(?i)alvar[^ ]*|levantamento|dep[^ ]{1,3}sito judicial|tr[^ ]{1,3}nsito em julgado|cumprimento de senten[^ ]*|satisfa[^ ]{1,6} da obriga[^ ]*|art\.?\s*924|extin[^ ]{1,6} .{0,40}pagamento|adimpl[^ ]*|comprovante de pagamento|guia de dep[^ ]*|recurso inominado|turma recursal') | ForEach-Object { $_.Value.ToLower() } | Select-Object -Unique)
        $snips = @()
        foreach ($mm in [regex]::Matches($t, '(?i)alvar|levantamento|satisfa|art\.?\s*924|extin[^ ]{1,6} .{0,40}pagamento|adimpl|dep[^ ]{1,3}sito judicial')) {
          $s0 = [Math]::Max(0, $mm.Index - 120); $snips += $t.Substring($s0, [Math]::Min(320, $t.Length - $s0))
          if ($snips.Count -ge 2) { break }
        }
        $events += [ordered]@{ date = $it.data_disponibilizacao; doc = $it.tipoDocumento; cls = $it.nomeClasse; unit = $it.nomeOrgao; hits = $hits; text = ($snips -join ' || ') }
      }
    }
    Append $fTime ([ordered]@{ process = $pn; rulingDate = $ds; court = $court; events = $events } | ConvertTo-Json -Depth 6 -Compress)
    Append $fDone $key; $done[$key] = $true
    if ($j % 25 -eq 0) { Log "  timelines $j/$($pick.Count)" }
  }
}

# one zip per file, so each upload stays small
$send = Join-Path (Get-Location) 'djen_antigos_enviar'
New-Item -ItemType Directory -Force -Path $send | Out-Null
Get-ChildItem $dir -File | Where-Object { $_.Name -ne 'done.txt' } | ForEach-Object {
  $z = Join-Path $send ($_.BaseName + '.zip')
  if (Test-Path $z) { Remove-Item $z }
  Compress-Archive -Path $_.FullName -DestinationPath $z
}
$mb = [Math]::Round(((Get-ChildItem $send -File | Measure-Object Length -Sum).Sum) / 1MB, 1)
Log "Done. Upload every file in this folder ($mb MB in total): $send"
