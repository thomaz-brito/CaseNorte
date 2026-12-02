# Probe the CNJ national judicial gazette API (DJEN) before designing the real collection: which filters it honours,
# how many communications a court publishes per day, page size and depth limits, response time and rate limiting.
# The API only answers Brazilian IP addresses. Runs in about 3-5 minutes on Windows PowerShell 5.1+.
# Usage: powershell -ExecutionPolicy Bypass -File .\djen_probe.ps1      -> writes djen_probe.txt (send it back)
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$base = 'https://comunicaapi.pje.jus.br/api/v1/comunicacao'
$outFile = Join-Path (Get-Location) 'djen_probe.txt'
if (Test-Path $outFile) { Remove-Item $outFile }
$day = (Get-Date).AddDays(-1)
while ($day.DayOfWeek -eq 'Saturday' -or $day.DayOfWeek -eq 'Sunday') { $day = $day.AddDays(-1) }
$d = $day.ToString('yyyy-MM-dd')

function Say($m) { Write-Host $m; Add-Content -Path $outFile -Value $m -Encoding UTF8 }

function Call($params) {
  $qs = ($params.GetEnumerator() | ForEach-Object { "$($_.Key)=$([uri]::EscapeDataString([string]$_.Value))" }) -join '&'
  $sw = [Diagnostics.Stopwatch]::StartNew()
  try {
    $r = Invoke-RestMethod -Uri "$base`?$qs" -TimeoutSec 120
    return @{ ok = $true; r = $r; ms = $sw.ElapsedMilliseconds; qs = $qs }
  } catch {
    return @{ ok = $false; err = $_.Exception.Message; ms = $sw.ElapsedMilliseconds; qs = $qs }
  }
}

function Show($label, $res, [scriptblock]$check) {
  if (-not $res.ok) { Say ("{0,-34} ERROR {1} ({2} ms)" -f $label, $res.err, $res.ms); return }
  $items = @($res.r.items)
  $match = ''
  if ($check -and $items.Count -gt 0) { $n = @($items | Where-Object $check).Count; $match = " | items matching the filter: $n/$($items.Count)" }
  Say ("{0,-34} count={1} items={2} ({3} ms){4}" -f $label, $res.r.count, $items.Count, $res.ms, $match)
}

Say "DJEN probe, day tested: $d, run at $(Get-Date -Format 's')"
$one = @{ siglaTribunal = 'TJRJ'; dataDisponibilizacaoInicio = $d; dataDisponibilizacaoFim = $d; pagina = 1; itensPorPagina = 100 }

Say "`n== 1. Volume per court on one day (count is capped at 10000 if larger) =="
foreach ($c in 'TJRJ', 'TJSP', 'TJMG', 'TJBA', 'TJPE', 'TJDFT', 'TJRS', 'TJPR', 'TJGO', 'TJCE') {
  $p = $one.Clone(); $p.siglaTribunal = $c; $p.itensPorPagina = 5
  Show $c (Call $p) $null
}

Say "`n== 2. Page size and depth =="
foreach ($n in 100, 200, 500) { $p = $one.Clone(); $p.itensPorPagina = $n; Show "itensPorPagina=$n" (Call $p) $null }
foreach ($pg in 50, 100, 101, 200) { $p = $one.Clone(); $p.itensPorPagina = 100; $p.pagina = $pg; Show "pagina=$pg (x100)" (Call $p) $null }

Say "`n== 3. Which filters are honoured (baseline = TJRJ, one day) =="
$baseRes = Call $one
Show 'baseline' $baseRes $null
$sample = @($baseRes.r.items)
$proc = ($sample | Where-Object { $_.numero_processo } | Select-Object -First 1).numero_processo
$procMask = ($sample | Where-Object { $_.numeroprocessocommascara } | Select-Object -First 1).numeroprocessocommascara
$orgao = ($sample | Select-Object -First 1).idOrgao
$tests = [ordered]@{
  'codigoClasse=436'           = @{ codigoClasse = '436' }
  'nomeClasse=JUIZADO'         = @{ nomeClasse = 'PROCEDIMENTO DO JUIZADO ESPECIAL CIVEL' }
  'tipoDocumento=Sentenca'     = @{ tipoDocumento = 'Sentença' }
  'tipoComunicacao=Intimacao'  = @{ tipoComunicacao = 'Intimação' }
  'texto=JULGO PROCEDENTE'     = @{ texto = 'JULGO PROCEDENTE' }
  'nomeParte=AZUL LINHAS'      = @{ nomeParte = 'AZUL LINHAS AEREAS' }
  'nomeParte=AZUL (short)'     = @{ nomeParte = 'AZUL' }
  'orgaoId'                    = @{ orgaoId = "$orgao" }
  'idOrgao'                    = @{ idOrgao = "$orgao" }
  'meio=D'                     = @{ meio = 'D' }
}
$checks = @{
  'codigoClasse=436'          = { $_.codigoClasse -eq '436' }
  'nomeClasse=JUIZADO'        = { $_.nomeClasse -match 'JUIZADO' }
  'tipoDocumento=Sentenca'    = { $_.tipoDocumento -match 'Senten' }
  'tipoComunicacao=Intimacao' = { $_.tipoComunicacao -match 'Intima' }
  'texto=JULGO PROCEDENTE'    = { $_.texto -match 'PROCEDENTE' }
  'nomeParte=AZUL LINHAS'     = { ($_.destinatarios | ForEach-Object { $_.nome }) -join ' ' -match 'AZUL' }
  'nomeParte=AZUL (short)'    = { ($_.destinatarios | ForEach-Object { $_.nome }) -join ' ' -match 'AZUL' }
  'orgaoId'                   = { "$($_.idOrgao)" -eq "$orgao" }
  'idOrgao'                   = { "$($_.idOrgao)" -eq "$orgao" }
  'meio=D'                    = { $_.meio -eq 'D' }
}
foreach ($k in $tests.Keys) {
  $p = $one.Clone(); foreach ($e in $tests[$k].GetEnumerator()) { $p[$e.Key] = $e.Value }
  Show $k (Call $p) $checks[$k]
  Start-Sleep -Milliseconds 300
}
# combined filters, which is what the real collection would use
$p = $one.Clone(); $p.codigoClasse = '436'; $p.tipoDocumento = 'Sentença'
Show 'classe 436 + Sentenca' (Call $p) { $_.codigoClasse -eq '436' -and $_.tipoDocumento -match 'Senten' }

Say "`n== 4. One process, full history (timeline: citation -> sentence -> payment) =="
foreach ($pn in @($proc, $procMask)) {
  if (-not $pn) { continue }
  $res = Call @{ numeroProcesso = $pn; pagina = 1; itensPorPagina = 100 }
  Show "numeroProcesso=$pn" $res $null
  if ($res.ok) { foreach ($it in @($res.r.items)) { Say ("   {0} {1} | {2} | {3}" -f $it.data_disponibilizacao, $it.siglaTribunal, $it.tipoDocumento, $it.nomeClasse) } }
}

Say "`n== 5. Fields of one item =="
if ($sample.Count -gt 0) { Say ((($sample[0].PSObject.Properties | ForEach-Object { $_.Name }) -join ', ')) }

Say "`n== 6. Rate limit: 25 quick calls =="
$errs = 0; $sw = [Diagnostics.Stopwatch]::StartNew()
for ($i = 1; $i -le 25; $i++) { $p = $one.Clone(); $p.itensPorPagina = 5; $p.pagina = $i; $r = Call $p; if (-not $r.ok) { $errs++; Say "   call $i error: $($r.err)" } }
Say "   25 calls in $([math]::Round($sw.Elapsed.TotalSeconds,1)) s, errors: $errs"

Say "`nDone. Send the file: $outFile"
