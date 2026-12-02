$siteRoot = 'C:\Users\emreu\.gemini\antigravity\scratch\cazzy\site'
$html = Get-Content (Join-Path $siteRoot 'index.html') -Raw
$appJs = Get-Content (Join-Path $siteRoot 'app.js') -Raw
$dataJs = Get-Content (Join-Path $siteRoot 'data.js') -Raw

# 1. Verify every getElementById in app.js exists in index.html
$idCalls = [regex]::Matches($appJs, "getElementById\('([^']+)'\)") | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
$missingIds = @()
foreach ($id in $idCalls) {
    if ($html -notmatch "id=""$id""") {
        $missingIds += $id
    }
}
Write-Output ("DOM IDs checked: {0} | Missing: {1}" -f $idCalls.Count, $missingIds.Count)
if ($missingIds.Count -gt 0) { $missingIds | ForEach-Object { Write-Output "MISSING ID: $_" } }

# 2. Verify all phone cases have discountPercent: 20
$phoneCount = ([regex]::Matches($dataJs, "category:\s*'phone-case'")).Count
$discount20Count = ([regex]::Matches($dataJs, "discountPercent:\s*20")).Count
$airpodsCount = ([regex]::Matches($dataJs, "category:\s*'airpods'")).Count
$cardholderCount = ([regex]::Matches($dataJs, "category:\s*'cardholder'")).Count
$lifestyleCount = ([regex]::Matches($dataJs, "category:\s*'lifestyle'")).Count
$setsCount = ([regex]::Matches($dataJs, "id:\s*'set-")).Count
$looksCount = ([regex]::Matches($dataJs, "id:\s*'look-")).Count

Write-Output "Phone Cases: $phoneCount (with 20% discount: $discount20Count)"
Write-Output "AirPods Cases: $airpodsCount"
Write-Output "Cardholders: $cardholderCount"
Write-Output "Lifestyle & Charms: $lifestyleCount"
Write-Output "Complete-the-Set Bundles: $setsCount"
Write-Output "Lookbook Frames: $looksCount"
