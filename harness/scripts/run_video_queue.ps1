# Sequential download -> audio -> AssemblyAI -> delete media
$ErrorActionPreference = "Continue"
$env:PYTHONIOENCODING = "utf-8"
$yt = "D:\videos\tools\claude-real-video\venv\Scripts\yt-dlp.exe"
$py = "D:\videos\tools\claude-real-video\venv\Scripts\python.exe"
$scratch = "D:\apps\_scratch\media"
$log = "D:\apps\harness\inventory\video-pipeline-log.jsonl"
New-Item -ItemType Directory -Force -Path $scratch | Out-Null

function Write-Log([hashtable]$obj) {
  ($obj | ConvertTo-Json -Compress) | Add-Content -Encoding UTF8 $log
}

function Process-ExistingVideo([string]$stem, [string]$video, [string]$outTranscript, [string]$title) {
  Write-Host "==== process existing $stem ===="
  New-Item -ItemType Directory -Force -Path (Split-Path $outTranscript) | Out-Null
  $audio = Join-Path $scratch "$stem.mp3"
  $probe = & ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 $video 2>$null
  if (-not $probe) {
    Write-Host "FAIL corrupt $video"
    Remove-Item -Force $video -ErrorAction SilentlyContinue
    Write-Log @{stem=$stem; status="corrupt"; at=(Get-Date).ToString("o")}
    return $false
  }
  Write-Host "duration=$probe"
  cmd /c "ffmpeg -y -i `"$video`" -vn -ac 1 -ar 16000 -b:a 48k `"$audio`" >NUL 2>&1"
  Remove-Item -Force $video -ErrorAction SilentlyContinue
  if (-not (Test-Path $audio)) {
    Write-Log @{stem=$stem; status="ffmpeg_fail"; at=(Get-Date).ToString("o")}
    return $false
  }
  & $py "D:\apps\harness\scripts\transcribe_media.py" $audio $outTranscript $title
  if (Test-Path $outTranscript) {
    Remove-Item -Force $audio -ErrorAction SilentlyContinue
    Write-Log @{stem=$stem; status="ok"; transcript=$outTranscript; at=(Get-Date).ToString("o")}
    Write-Host "OK $outTranscript"
    return $true
  }
  Write-Log @{stem=$stem; status="transcribe_fail"; at=(Get-Date).ToString("o")}
  return $false
}

function Process-Item([string]$stem, [string]$driveId, [string]$outTranscript, [string]$title) {
  Write-Host ""
  Write-Host "==== $stem / $title ===="
  if (Test-Path $outTranscript) {
    Write-Host "SKIP already have transcript"
    Write-Log @{stem=$stem; status="skip_exists"; at=(Get-Date).ToString("o")}
    return
  }
  New-Item -ItemType Directory -Force -Path (Split-Path $outTranscript) | Out-Null
  $video = Join-Path $scratch "$stem.mp4"
  $audio = Join-Path $scratch "$stem.mp3"

  if (Test-Path $video) {
    $ok = Process-ExistingVideo $stem $video $outTranscript $title
    if ($ok) { return }
  }

  Remove-Item -Force $video,"$video.part",$audio -ErrorAction SilentlyContinue
  Write-Host "[1] download $driveId"
  & $yt --no-playlist --no-continue -o (Join-Path $scratch "$stem.%(ext)s") --retries 25 "https://drive.google.com/file/d/$driveId/view"
  if (-not (Test-Path $video)) {
    $found = Get-ChildItem $scratch -Filter "$stem.*" | Where-Object { $_.Extension -match "mp4|mkv|webm|mov" } | Select-Object -First 1
    if ($found) { $video = $found.FullName } else {
      Write-Log @{stem=$stem; status="download_fail"; driveId=$driveId; at=(Get-Date).ToString("o")}
      Write-Host "FAIL download"
      return
    }
  }
  [void](Process-ExistingVideo $stem $video $outTranscript $title)
}

$queue = @(
  @{stem="m2-a02"; id="1O2j0wY6Z5JaILO_VFONWqaAQnotIu4d_"; out="D:\apps\harness\modules\m2\videos\aula-02\transcript.md"; title="Modulo 2 - Video Aula 2"},
  @{stem="m1-a01"; id="1pdzzyjIhkp1J7BWSS0xYs0JNUZRYLDil"; out="D:\apps\harness\modules\m1\videos\aula-01\transcript.md"; title="Modulo 1 - Video Aula 1"},
  @{stem="m1-a02"; id="191IDwUtZ3VmXbwqMnihiY-uDEixGuNGD"; out="D:\apps\harness\modules\m1\videos\aula-02\transcript.md"; title="Modulo 1 - Video Aula 2"},
  @{stem="m1-a03"; id="1d9IFgHRN0UGe_bw336TFU4zza3INpD_p"; out="D:\apps\harness\modules\m1\videos\aula-03\transcript.md"; title="Modulo 1 - Video Aula 3"},
  @{stem="m1-a04"; id="1ktCiTgO7vvEJzxY7bouNkqg04s3JM2Ty"; out="D:\apps\harness\modules\m1\videos\aula-04\transcript.md"; title="Modulo 1 - Video Aula 4"},
  @{stem="m3-a01"; id="1Gb4_uKVPdMR6FZ4g9eTol8A7iefBTY07"; out="D:\apps\harness\modules\m3\videos\aula-01\transcript.md"; title="Modulo 3 - Video Aula 1"},
  @{stem="m3-a02"; id="1x2XgH3mYKoo3E-U24uCifLtqbMMqBXUL"; out="D:\apps\harness\modules\m3\videos\aula-02\transcript.md"; title="Modulo 3 - Video Aula 2"},
  @{stem="m3-a03"; id="123syMgBruQfRe8xq8JWLnL9GKqSbNu9i"; out="D:\apps\harness\modules\m3\videos\aula-03\transcript.md"; title="Modulo 3 - Video Aula 3"},
  @{stem="m3-a04"; id="1APFEghLM-0Jjlioq4L1a6g5EK9ydlhh9"; out="D:\apps\harness\modules\m3\videos\aula-04\transcript.md"; title="Modulo 3 - Video Aula 4"},
  @{stem="aulao-07"; id="1veydbCfxfdG-UKISOiOxQDpNvvSlvFoL"; out="D:\apps\harness\auloes\07\transcript.md"; title="Aulao 07 - 2026-11-05"},
  @{stem="aulao-06"; id="1n5y8qIEFQjaiUJqO7UsR39Wt6PJVIs9Q"; out="D:\apps\harness\auloes\06\transcript.md"; title="Aulao 06 - 2026-10-26"},
  @{stem="aulao-05"; id="18j2T1Oa8YBH5UKooM4FFXyNgYk3hOP-u"; out="D:\apps\harness\auloes\05\transcript.md"; title="Aulao 05 - 2026-10-19"},
  @{stem="aulao-04"; id="1iDlXdTJIb-7KRQwAyL3ydYvSeoeIm-4S"; out="D:\apps\harness\auloes\04\transcript.md"; title="Aulao 04 - 2026-10-05"},
  @{stem="aulao-03"; id="1aRR5-EQ-0Q6mNl7zX2t8AlQcV8YvbeBJ"; out="D:\apps\harness\auloes\03\transcript.md"; title="Aulao 03 - 2026-09-30"},
  @{stem="aulao-02"; id="1jla2kDqyKv87YuU1l3Vt2I8Klhh-r2Ej"; out="D:\apps\harness\auloes\02\transcript.md"; title="Aulao 02 - 2026-09-21"},
  @{stem="aulao-01"; id="1vOqrgG6Pop5ibPWVP67kqbitkK5CUoG5"; out="D:\apps\harness\auloes\01\transcript.md"; title="Aulao 01 - 2026-09-14"}
)

foreach ($q in $queue) {
  Process-Item $q.stem $q.id $q.out $q.title
}

Write-Host ""
Write-Host "QUEUE DONE"
if (Test-Path $log) { Get-Content $log | Select-Object -Last 40 }
