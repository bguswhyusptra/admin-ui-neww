param(
  [Parameter(Position = 0)]
  [string]$Message
)

$ErrorActionPreference = "Stop"

if (-not $Message -or [string]::IsNullOrWhiteSpace($Message)) {
  $Message = "update: " + (Get-Date -Format "yyyy-MM-dd HH:mm")
}

$insideWorkTree = git rev-parse --is-inside-work-tree 2>$null
if ($LASTEXITCODE -ne 0 -or $insideWorkTree -ne "true") {
  Write-Error "This folder is not a Git repository."
  exit 1
}

$branch = (git branch --show-current).Trim()
if ([string]::IsNullOrWhiteSpace($branch)) {
  Write-Error "Cannot detect current Git branch."
  exit 1
}

git add -A

$hasStagedChanges = git diff --cached --name-only
if (-not $hasStagedChanges) {
  Write-Host "No changes to commit."
  exit 0
}

git commit -m $Message
git push origin $branch

Write-Host "Done: pushed to origin/$branch"
