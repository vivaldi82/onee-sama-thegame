<#
Pemeriksaan otomatis sebelum commit dan push. Dipakai oleh alur "Do the git thing" (docs/ai/GIT_WORKFLOW.md).
Keluar dengan kode 1 bila ada pemeriksaan yang gagal. Tidak mengubah apa pun.
Pemakaian: powershell -ExecutionPolicy Bypass -File scripts/ai/pre-push-check.ps1
#>
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
Set-Location $root
$fail = @()

function Write-Check($ok, $msg) {
    if ($ok) { Write-Host "[OK]   $msg" } else { Write-Host "[GAGAL] $msg"; $script:fail += $msg }
}

# 1. Identitas git
Write-Check ([bool](git config user.name)) 'git user.name terisi'
Write-Check ([bool](git config user.email)) 'git user.email terisi'

# 2. Berkas yang akan masuk (staged + belum terlacak + berubah)
$files = @(git status --porcelain=v1 --untracked-files=all | ForEach-Object { $_.Substring(3).Trim('"') })
Write-Host "Berkas berubah: $($files.Count)"

# 3. Berkas rahasia tidak boleh ikut
$secretFiles = $files | Where-Object { $_ -match '(^|/)\.env($|\.)' -and $_ -notmatch '\.env\.example$' -or $_ -match '\.(pem|key)$' -or $_ -match '(^|/)auth\.json$' }
Write-Check (-not $secretFiles) "Tidak ada berkas rahasia ($($secretFiles -join ', '))"

# 4. Pola token di isi berkas teks yang berubah
$patterns = @(
    '[MNO][A-Za-z\d_-]{23,25}\.[A-Za-z\d_-]{6}\.[A-Za-z\d_-]{27,}',  # token bot Discord
    '(?<![A-Za-z0-9])sk-[A-Za-z0-9_-]{20,}',                          # API key OpenAI/Anthropic
    'AKIA[0-9A-Z]{16}',                                               # AWS access key
    '-----BEGIN [A-Z ]*PRIVATE KEY-----',
    '(?i)(password|secret|token)\s*[:=]\s*["''][^"'']{8,}["'']'
)
$hits = @()
foreach ($f in $files) {
    $p = Join-Path $root $f
    if (-not (Test-Path $p -PathType Leaf)) { continue }
    if ($f -match '\.(docx|pdf|png|jpg|zip)$' -or (Get-Item $p).Length -gt 2MB) { continue }
    foreach ($pat in $patterns) {
        # -CaseSensitive: tanpa ini 'TASK-001-...' cocok dengan pola 'sk-'.
        if (Select-String -Path $p -Pattern $pat -CaseSensitive -Quiet) { $hits += "$f ~ $pat" }
    }
}
Write-Check (-not $hits) "Tidak ada pola token/secret ($($hits -join '; '))"

# 5. TODO/FIXME wajib punya ID TD-### (RULEBOOK §5.16)
$todo = @()
foreach ($f in $files | Where-Object { $_ -match '\.(js|mjs|cjs|jsx|ts|json|ps1|sql)$' -and $_ -ne 'scripts/ai/pre-push-check.ps1' }) {
    $p = Join-Path $root $f
    if (Test-Path $p -PathType Leaf) {
        $todo += Select-String -Path $p -Pattern '\b(TODO|FIXME)\b' | Where-Object { $_.Line -notmatch 'TD-\d{3}' } | ForEach-Object { "$($f):$($_.LineNumber)" }
    }
}
Write-Check (-not $todo) "TODO/FIXME punya ID TD-### ($($todo -join ', '))"

# 6. HANDOFF ikut diperbarui bila ada perubahan lain (RULEBOOK §0.1)
$others = $files | Where-Object { $_ -ne 'docs/ai/HANDOFF.md' }
Write-Check (-not $others -or ($files -contains 'docs/ai/HANDOFF.md')) 'docs/ai/HANDOFF.md ikut diperbarui'

# 7. Migrasi yang sudah ter-commit tidak boleh diedit (RULEBOOK §5.8)
$editedMigrations = @(git status --porcelain=v1 | Where-Object { $_ -match '^( M|M |MM|R ) .*migrations/' })
Write-Check (-not $editedMigrations) "Tidak ada migrasi lama yang diedit ($($editedMigrations -join ', '))"

# 8. Lint dan test bila proyek Node sudah ada
if (Test-Path (Join-Path $root 'package.json')) {
    $pkg = Get-Content (Join-Path $root 'package.json') -Raw | ConvertFrom-Json
    foreach ($s in 'lint', 'test') {
        if ($pkg.scripts.$s) {
            npm run $s --silent
            Write-Check ($LASTEXITCODE -eq 0) "npm run $s"
        }
    }
}

if ($fail.Count) { Write-Host "`n$($fail.Count) pemeriksaan gagal. Jangan commit/push sebelum diperbaiki."; exit 1 }
Write-Host "`nSemua pemeriksaan lulus."
exit 0
