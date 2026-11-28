# Runs the no-context baseline prompt through Codex CLI (GPT family) N times.
# Run from the repo root in PowerShell:  .\scripts\codex_baseline.ps1 -Runs 5
# Then: git add data/baseline; git commit -m "baseline: codex"; git push
param([int]$Runs = 5)
$prompt = Get-Content -Raw prompts/baseline.md
New-Item -ItemType Directory -Force -Path runs/codex | Out-Null
for ($i = 1; $i -le $Runs; $i++) {
  $out = "runs/codex/baseline-$i.txt"
  codex exec --skip-git-repo-check --sandbox read-only -o $out $prompt
  Write-Host "run $i -> $out"
}
python scripts/collect_codex.py
