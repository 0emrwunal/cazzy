$siteRoot = 'C:\Users\emreu\.gemini\antigravity\scratch\cazzy\site'
$html = Get-Content (Join-Path $siteRoot 'index.html') -Raw
$data = Get-Content (Join-Path $siteRoot 'data.js') -Raw
$combined = $html + "`n" + $data

$matches = [regex]::Matches($combined, 'assets/[a-zA-Z0-9_./-]+') | ForEach-Object { $_.Value } | Sort-Object -Unique
$missing = @()
foreach ($m in $matches) {
    $full = Join-Path $siteRoot ($m -replace '/', '\')
    if (-not (Test-Path $full)) {
        $missing += $m
    }
}

Write-Output ("Unique asset paths referenced: {0}" -f $matches.Count)
Write-Output ("Missing assets: {0}" -f $missing.Count)
if ($missing.Count -gt 0) {
    $missing | ForEach-Object { Write-Output "MISSING: $_" }
}

# Check originals coverage
$origRefs = $matches | Where-Object { $_ -like 'assets/originals/*' }
Write-Output ("Originals directly referenced: {0} / 50" -f $origRefs.Count)
1..50 | ForEach-Object {
    $name = ('assets/originals/orig_{0:D2}.jpg' -f $_)
    if ($origRefs -notcontains $name) {
        Write-Output "Originals represented via crops: $name"
    }
}
