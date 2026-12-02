# Collect small-claims court sentences (Juizado Especial Civel) against large defendants from the CNJ national judicial
# gazette API (DJEN). The API only answers Brazilian IP addresses, so this runs on a machine in Brazil (Windows PowerShell 5.1+).
# Output: djen_paylaw.zip (one JSON object per line) in the folder where it runs, plus a log of every query.
# Usage: powershell -ExecutionPolicy Bypass -File .\djen_collect.ps1            (about 20-40 minutes)
#        powershell -ExecutionPolicy Bypass -File .\djen_collect.ps1 -MaxPages 2  (quick test, a few minutes)
param(
  [int]$MaxPages = 30,          # pages per query (court x defendant)
  [int]$PageSize = 50,          # Windows PowerShell 5.1 fails on JSON responses above ~2 MB, so keep pages small
  [int]$Days = 120,             # how far back from today
  [string[]]$Courts = @('TJRJ', 'TJMG', 'TJSP', 'TJBA', 'TJPE', 'TJDFT')
)

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$ErrorActionPreference = 'Stop'
$base = 'https://comunicaapi.pje.jus.br/api/v1/comunicacao'
$defendants = [ordered]@{
  'aerea'     = @('AZUL LINHAS AEREAS', 'GOL LINHAS AEREAS', 'TAM LINHAS AEREAS')
  'banco'     = @('ITAU UNIBANCO', 'BANCO BRADESCO', 'BANCO SANTANDER', 'NU PAGAMENTOS')
  'operadora' = @('CLARO S', 'TELEFONICA BRASIL', 'TIM S')
}
$end = Get-Date
$start = $end.AddDays(-$Days)
$out = Join-Path (Get-Location) 'djen_paylaw.jsonl'
$log = Join-Path (Get-Location) 'djen_paylaw.log'
if (Test-Path $out) { Remove-Item $out }
if (Test-Path $log) { Remove-Item $log }
$seen = @{}
$kept = 0

function Write-Log($msg) {
  $line = "{0} {1}" -f (Get-Date -Format 'HH:mm:ss'), $msg
  Write-Host $line
  Add-Content -Path $log -Value $line -Encoding UTF8
}

function Get-Page($court, $party, $page) {
  $q = @{
    siglaTribunal = $court; nomeParte = $party; pagina = $page; itensPorPagina = $PageSize
    dataDisponibilizacaoInicio = $start.ToString('yyyy-MM-dd'); dataDisponibilizacaoFim = $end.ToString('yyyy-MM-dd')
  }
  $qs = ($q.GetEnumerator() | ForEach-Object { "$($_.Key)=$([uri]::EscapeDataString([string]$_.Value))" }) -join '&'
  $wait = 5
  for ($try = 1; $try -le 5; $try++) {
    try { return Invoke-RestMethod -Uri "$base`?$qs" -TimeoutSec 90 }
    catch {
      $msg = $_.Exception.Message
      if ($msg -match '\(400\)|\(404\)') { Write-Log "  rejected: $msg"; return $null }
      Write-Log "  retry $try ($msg); waiting $wait s"; Start-Sleep -Seconds $wait; $wait *= 2
    }
  }
  return $null
}

function Clean($html) {
  if (-not $html) { return '' }
  $t = [System.Net.WebUtility]::HtmlDecode(($html -replace '<[^>]+>', ' '))
  return ($t -replace '\s+', ' ').Trim()
}

Write-Log "DJEN collection: $($Courts -join ',') | $($start.ToString('yyyy-MM-dd')) to $($end.ToString('yyyy-MM-dd')) | up to $MaxPages pages per query"
foreach ($court in $Courts) {
  foreach ($sector in $defendants.Keys) {
    foreach ($party in $defendants[$sector]) {
      $hits = 0
      for ($page = 1; $page -le $MaxPages; $page++) {
        $r = Get-Page $court $party $page
        if (-not $r -or -not $r.items -or $r.items.Count -eq 0) { break }
        if ($page -eq 1) { Write-Log "${court} | ${party}: $($r.count) communications" }
        foreach ($it in $r.items) {
          if ($seen.ContainsKey([string]$it.id)) { continue }
          $seen[[string]$it.id] = $true
          if ($it.nomeClasse -notmatch 'JUIZADO') { continue }
          $text = Clean $it.texto
          $isSentence = ($it.tipoDocumento -match 'Senten') -or ($text -match 'JULGO\s+(IM)?PROCEDENTE')
          if (-not $isSentence) { continue }
          $row = [ordered]@{
            id = $it.id; date = $it.data_disponibilizacao; court = $it.siglaTribunal; unit = $it.nomeOrgao
            process = $it.numeroprocessocommascara; cls = $it.nomeClasse; doc = $it.tipoDocumento
            sector = $sector; query = $party
            parties = @($it.destinatarios | ForEach-Object { [ordered]@{ name = $_.nome; side = $_.polo } })
            text = $(if ($text.Length -gt 20000) { $text.Substring(0, 6000) + ' [...] ' + $text.Substring($text.Length - 12000) } else { $text })
          }
          Add-Content -Path $out -Value ($row | ConvertTo-Json -Depth 5 -Compress) -Encoding UTF8
          $hits++; $kept++
        }
        if ($r.items.Count -lt $PageSize) { break }
        Start-Sleep -Milliseconds 700
      }
      Write-Log "  kept $hits sentences (total $kept)"
    }
  }
}

$zip = Join-Path (Get-Location) 'djen_paylaw.zip'
if (Test-Path $zip) { Remove-Item $zip }
Compress-Archive -Path $out, $log -DestinationPath $zip
Write-Log "Done: $kept sentences. Send this file: $zip"
