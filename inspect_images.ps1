Add-Type -AssemblyName System.Drawing
$files = Get-ChildItem 'C:\Users\emreu\.gemini\antigravity\scratch\cazzy\raw_images' | Sort-Object Name
$i = 1
foreach ($f in $files) {
    $img = [System.Drawing.Image]::FromFile($f.FullName)
    $hash = (Get-FileHash $f.FullName -Algorithm MD5).Hash.Substring(0,8)
    Write-Output ("{0:D2} | {1} | {2}x{3} | {4} | {5}" -f $i, $f.Name, $img.Width, $img.Height, $f.Length, $hash)
    $img.Dispose()
    $i++
}
