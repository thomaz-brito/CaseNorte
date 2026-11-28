# Runs the no-context baseline prompt through Codex CLI (GPT family) N times.
# From the repo root in PowerShell:
#   Set-ExecutionPolicy -Scope Process Bypass   # only if PowerShell blocks the script
#   .\scripts\codex_baseline.ps1 -Runs 5
# Then commit and push the runs/codex folder (GitHub Desktop is fine). Parsing happens on the other side.
param([int]$Runs = 5)
$prompt = Get-Content -Raw prompts/baseline.md
New-Item -ItemType Directory -Force -Path runs/codex | Out-Null
for ($i = 1; $i -le $Runs; $i++) {
  $out = "runs/codex/baseline-$i.txt"
  codex exec --skip-git-repo-check --sandbox read-only -o $out $prompt
  Write-Host "run $i -> $out"
}
