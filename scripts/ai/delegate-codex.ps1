<#
Menjalankan satu brief tugas di Codex (non-interaktif) dari root repositori.
Pemakaian:
  powershell -ExecutionPolicy Bypass -File scripts/ai/delegate-codex.ps1 -Task docs/ai/tasks/TASK-001-contoh.md [-Effort medium] [-ReadOnly]
Pesan terakhir Codex disimpan di docs/ai/tasks/logs/<nama-brief>.last.md
Autentikasi memakai login akun ChatGPT di aplikasi Codex; skrip ini tidak memakai API key.
#>
param(
    [Parameter(Mandatory = $true)][string]$Task,
    [ValidateSet('low', 'medium', 'high', 'xhigh', 'max')][string]$Effort = 'medium',
    [string]$Model = 'gpt-6.3-astra'
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$taskPath = Join-Path $root $Task
if (-not (Test-Path $taskPath)) { throw "Brief tidak ditemukan: $taskPath" }

# Lokasi codex.exe berubah setiap aplikasi Codex diperbarui, jadi dicari ulang setiap kali.
$codex = (Get-Command codex -ErrorAction SilentlyContinue).Source
if (-not $codex) {
    $pkg = Get-AppxPackage -Name 'OpenAI.Codex' | Sort-Object Version -Descending | Select-Object -First 1
    if ($pkg) { $codex = Join-Path $pkg.InstallLocation 'app\resources\codex.exe' }
}
if (-not $codex -or -not (Test-Path $codex)) { throw 'codex.exe tidak ditemukan. Pastikan aplikasi Codex terpasang.' }

$logDir = Join-Path $root 'docs\ai\tasks\logs'
New-Item -ItemType Directory -Force $logDir | Out-Null
$outFile = Join-Path $logDir (([IO.Path]::GetFileNameWithoutExtension($taskPath)) + '.last.md')

$relTask = $Task -replace '\\', '/'
$prompt = @"
Ikuti AGENTS.md di root repositori ini: baca RULEBOOK.md dan docs/ai/HANDOFF.md lebih dulu.
Muat skill sesuai RULEBOOK.md 10.6 dan baris "Skill" di brief; jangan memuat skill lain.
Lalu kerjakan brief tugas di $relTask, hanya isinya.
Setelah selesai, isi bagian "Hasil" di brief itu dan tambahkan entri log di docs/ai/HANDOFF.md.
"@

# Uji 2026-12-20: '-s read-only' tidak mencegah Codex menulis berkas di Windows, jadi opsi itu tidak disediakan.
$sandbox = 'workspace-write'

$prompt | & $codex exec `
    --skip-git-repo-check `
    -C $root `
    -m $Model `
    -c "model_reasoning_effort=`"$Effort`"" `
    -s $sandbox `
    -o $outFile `
    -
$code = $LASTEXITCODE
Write-Host "Codex selesai (exit $code). Pesan terakhir: $outFile"
exit $code
