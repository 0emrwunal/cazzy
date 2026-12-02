Add-Type -AssemblyName System.Drawing

$cropDir = 'C:\Users\emreu\.gemini\antigravity\scratch\cazzy\site\assets\crops'
$outDir = 'C:\Users\emreu\.gemini\antigravity\scratch\cazzy'
$files = Get-ChildItem $cropDir -Filter '*.jpg' | Sort-Object Name

$batchSize = 20
$cols = 5
$rows = 4
$cellW = 280
$cellH = 340
$pad = 14
$labelH = 26

$font = New-Object System.Drawing.Font('Segoe UI', 10, [System.Drawing.FontStyle]::Bold)
$brushBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(250, 247, 242))
$brushText = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 30, 25))
$penBorder = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(198, 167, 110), 1)

for ($b = 0; $b -lt [Math]::Ceiling($files.Count / $batchSize); $b++) {
    $sheetW = $cols * $cellW + ($cols + 1) * $pad
    $sheetH = $rows * ($cellH + $labelH) + ($rows + 1) * $pad
    $bmp = New-Object System.Drawing.Bitmap($sheetW, $sheetH)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.FillRectangle($brushBg, 0, 0, $sheetW, $sheetH)

    for ($i = 0; $i -lt $batchSize; $i++) {
        $idx = $b * $batchSize + $i
        if ($idx -ge $files.Count) { break }
        $f = $files[$idx]
        $col = $i % $cols
        $row = [Math]::Floor($i / $cols)
        $x = $pad + $col * ($cellW + $pad)
        $y = $pad + $row * ($cellH + $labelH + $pad)

        $img = [System.Drawing.Image]::FromFile($f.FullName)
        $scale = [Math]::Min($cellW / $img.Width, $cellH / $img.Height)
        $dw = [int]($img.Width * $scale)
        $dh = [int]($img.Height * $scale)
        $dx = $x + [int](($cellW - $dw) / 2)
        $dy = $y + [int](($cellH - $dh) / 2)

        $g.DrawRectangle($penBorder, $x, $y, $cellW, $cellH)
        $g.DrawImage($img, $dx, $dy, $dw, $dh)
        $g.DrawString($f.BaseName, $font, $brushText, $x + 2, $y + $cellH + 4)
        $img.Dispose()
    }

    $outPath = Join-Path $outDir ("crops_sheet_{0}.jpg" -f ($b + 1))
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $g.Dispose()
    $bmp.Dispose()
    Write-Output "Created $outPath"
}
