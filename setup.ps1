# Windows setup: .\setup.ps1 [target-project-folder]
param([string]$Target = (Get-Location).Path)
$Src = $PSScriptRoot
if ($Target -ne $Src) {
  foreach ($d in '.claude','scripts','library','.playwright','projects') { Copy-Item -Recurse -Force "$Src\$d" $Target }
  Copy-Item -Force "$Src\.mcp.json" $Target
  if (-not (Test-Path "$Target\.env")) { Copy-Item "$Src\.env.example" "$Target\.env" }
}
Push-Location "$Target\scripts\ui-design"; npm install; npx playwright install chromium; Pop-Location
npm install -g @playwright/cli
python -m pip install -r "$Src\requirements.txt"
Write-Host "Done. Fill in $Target\.env, then open Claude Code in $Target"
