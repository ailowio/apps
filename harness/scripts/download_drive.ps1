param(
  [Parameter(Mandatory = $true)][string]$DriveId,
  [Parameter(Mandatory = $true)][string]$OutPath
)

$ErrorActionPreference = "Stop"
$yt = "D:\videos\tools\claude-real-video\venv\Scripts\yt-dlp.exe"
$url = "https://drive.google.com/file/d/$DriveId/view"
$dir = Split-Path -Parent $OutPath
New-Item -ItemType Directory -Force -Path $dir | Out-Null

Write-Host "Downloading $DriveId -> $OutPath"
& $yt --no-playlist -o $OutPath --retries 10 --fragment-retries 10 $url
if ($LASTEXITCODE -ne 0) {
  # Fallback export URL
  $export = "https://drive.google.com/uc?export=download&id=$DriveId&confirm=t"
  Write-Host "yt-dlp failed ($LASTEXITCODE); trying curl export URL"
  curl.exe -L --retry 5 -o $OutPath $export
  if (-not (Test-Path $OutPath) -or (Get-Item $OutPath).Length -lt 10000) {
    throw "Download failed for $DriveId"
  }
}
Write-Host "OK size=$((Get-Item $OutPath).Length)"
