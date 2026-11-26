param(
  [Parameter(Mandatory = $true)][string]$DriveId,
  [Parameter(Mandatory = $true)][string]$OutTranscript,
  [Parameter(Mandatory = $true)][string]$Title,
  [string]$Stem = "media"
)

$ErrorActionPreference = "Stop"
$venvPy = "D:\videos\tools\claude-real-video\venv\Scripts\python.exe"
$yt = "D:\videos\tools\claude-real-video\venv\Scripts\yt-dlp.exe"
$scratch = "D:\apps\_scratch\media"
New-Item -ItemType Directory -Force -Path $scratch | Out-Null

$videoPattern = Join-Path $scratch "$Stem.%(ext)s"
$videoPath = Join-Path $scratch "$Stem.mp4"
$audioPath = Join-Path $scratch "$Stem.mp3"

Write-Host "=== $Title ==="
Write-Host "[1/4] download $DriveId"
& $yt --no-playlist -o $videoPattern --retries 15 "https://drive.google.com/file/d/$DriveId/view"
if (-not (Test-Path $videoPath)) {
  $found = Get-ChildItem $scratch -Filter "$Stem.*" | Where-Object { $_.Extension -match 'mp4|mkv|webm|mov' } | Select-Object -First 1
  if ($found) { $videoPath = $found.FullName } else { throw "video missing after download" }
}

Write-Host "[2/4] extract audio -> $audioPath ($((Get-Item $videoPath).Length) bytes video)"
ffmpeg -y -i $videoPath -vn -ac 1 -ar 16000 -b:a 48k $audioPath
if (-not (Test-Path $audioPath)) { throw "audio extract failed" }
Remove-Item -Force $videoPath
Write-Host "video deleted; audio=$((Get-Item $audioPath).Length) bytes"

Write-Host "[3/4] transcribe"
& $venvPy "D:\apps\harness\scripts\transcribe_media.py" $audioPath $OutTranscript $Title
if ($LASTEXITCODE -ne 0) { throw "transcription failed" }

Write-Host "[4/4] delete audio"
Remove-Item -Force $audioPath -ErrorAction SilentlyContinue
Write-Host "DONE $OutTranscript"
