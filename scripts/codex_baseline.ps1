# Runs the no-context baseline prompt through Codex CLI (GPT family) N times.
# From the repo root in PowerShell:
#   Set-ExecutionPolicy -Scope Process Bypass   # only if PowerShell blocks the script
#   .\scripts\codex_baseline.ps1 -Runs 5
# Then commit and push the runs/codex folder (GitHub Desktop is fine). Parsing happens on the other side.
# The prompt goes through stdin ("-"): Windows PowerShell 5.1 mangles quotes in long arguments to native programs.
param([int]$Runs = 5)
$OutputEncoding = [System.Text.Encoding]::UTF8
New-Item -ItemType Directory -Force -Path runs/codex | Out-Null
for ($i = 1; $i -le $Runs; $i++) {
  $out = "runs/codex/baseline-$i.txt"
  Get-Content -Raw prompts/baseline.md | codex exec --skip-git-repo-check --sandbox read-only -o $out -
  Write-Host "run $i -> $out"
}
