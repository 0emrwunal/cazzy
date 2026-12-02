Add-Type -AssemblyName System.Drawing

$rawDir = 'C:\Users\emreu\.gemini\antigravity\scratch\cazzy\raw_images'
$origDir = 'C:\Users\emreu\.gemini\antigravity\scratch\cazzy\site\assets\originals'
$cropDir = 'C:\Users\emreu\.gemini\antigravity\scratch\cazzy\site\assets\crops'

New-Item -ItemType Directory -Force -Path $origDir | Out-Null
New-Item -ItemType Directory -Force -Path $cropDir | Out-Null

# Copy all 50 originals into assets/originals with clean sequential names + manifest
$files = Get-ChildItem $rawDir -Filter '*.jpeg' | Sort-Object Name
$idx = 1
foreach ($f in $files) {
    $destName = ("orig_{0:D2}.jpg" -f $idx)
    Copy-Item $f.FullName (Join-Path $origDir $destName) -Force
    $idx++
}

function Save-Crop($srcFileName, $outName, $x1, $y1, $x2, $y2) {
    $srcPath = Join-Path $rawDir $srcFileName
    if (-not (Test-Path $srcPath)) {
        Write-Error "Missing: $srcPath"
        return
    }
    $srcImg = [System.Drawing.Image]::FromFile($srcPath)
    $w = $srcImg.Width
    $h = $srcImg.Height

    $rx = [Math]::Max(0, [int][Math]::Round($x1 * $w))
    $ry = [Math]::Max(0, [int][Math]::Round($y1 * $h))
    $rw = [Math]::Min($w - $rx, [int][Math]::Round(($x2 - $x1) * $w))
    $rh = [Math]::Min($h - $ry, [int][Math]::Round(($y2 - $y1) * $h))

    $rect = New-Object System.Drawing.Rectangle($rx, $ry, $rw, $rh)
    $bmp = New-Object System.Drawing.Bitmap($rw, $rh)
    $bmp.SetResolution($srcImg.HorizontalResolution, $srcImg.VerticalResolution)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($srcImg, (New-Object System.Drawing.Rectangle(0, 0, $rw, $rh)), $rect, [System.Drawing.GraphicsUnit]::Pixel)

    $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' } | Select-Object -First 1
    $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 92L)

    $outPath = Join-Path $cropDir $outName
    $bmp.Save($outPath, $jpegCodec, $encParams)

    $g.Dispose()
    $bmp.Dispose()
    $srcImg.Dispose()
    Write-Output "Saved $outName ($rw x $rh)"
}

# 1. 15.14.56.jpeg (5 Cardholders diagonal)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56.jpeg' 'cardholder_burgundy_pebbled.jpg' 0.06 0.14 0.41 0.52
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56.jpeg' 'cardholder_olive_pebbled.jpg'    0.19 0.23 0.53 0.60
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56.jpeg' 'cardholder_saddle_pebbled.jpg'   0.32 0.31 0.66 0.68
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56.jpeg' 'cardholder_teal_pebbled.jpg'     0.45 0.39 0.79 0.76
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56.jpeg' 'cardholder_cream_pebbled.jpg'    0.58 0.48 0.94 0.85

# 2. 15.14.56 (2).jpeg (2 MagSafe Cardholders + Gold Charms Dish)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56 (2).jpeg' 'magsafe_burgundy.jpg' 0.17 0.28 0.53 0.65
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56 (2).jpeg' 'magsafe_cream.jpg'    0.48 0.34 0.83 0.70
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56 (2).jpeg' 'charms_gold_dish.jpg' 0.50 0.11 0.79 0.35

# 3. 15.14.56 (4).jpeg (3 Cardholders on slate/walnut)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56 (4).jpeg' 'cardholder_obsidian_slate.jpg' 0.06 0.20 0.46 0.56
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56 (4).jpeg' 'cardholder_navy_slate.jpg'     0.29 0.30 0.69 0.67
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.56 (4).jpeg' 'cardholder_forest_slate.jpg'   0.52 0.40 0.92 0.77

# 4. 15.14.59.jpeg (8 Phone Cases Grid - cropping out Turkish header)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59.jpeg' 'editorial_lineup.jpg'     0.03 0.28 0.97 0.97
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59.jpeg' 'case_burgundy_polka.jpg'   0.05 0.29 0.30 0.62
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59.jpeg' 'case_burgundy_tartan.jpg'  0.28 0.29 0.51 0.62
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59.jpeg' 'case_olive_quilted.jpg'    0.49 0.29 0.72 0.62
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59.jpeg' 'case_olive_floral_bow.jpg' 0.69 0.29 0.95 0.62
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59.jpeg' 'case_caramel_checker.jpg'  0.08 0.60 0.30 0.94
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59.jpeg' 'case_teal_botanical.jpg'   0.29 0.60 0.52 0.94
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59.jpeg' 'case_ivory_rose.jpg'       0.50 0.60 0.74 0.94
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59.jpeg' 'case_cream_heart.jpg'      0.70 0.60 0.95 0.94

# 5. 15.14.59 (2).jpeg (Denim + Ivory Star + Teal Cardholder + Dachshund AirPods)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59 (2).jpeg' 'case_ivory_star_set.jpg'  0.43 0.10 0.99 0.89
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59 (2).jpeg' 'cardholder_teal_duo.jpg'  0.39 0.40 0.67 0.64
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59 (2).jpeg' 'airpods_dachshund.jpg'    0.32 0.63 0.73 0.95

# 6. 15.14.59 (5).jpeg (Ivory Star MagSafe Case + Teal Cardholder)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59 (5).jpeg' 'case_ivory_star_solo.jpg'   0.14 0.12 0.76 0.93
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.59 (5).jpeg' 'cardholder_teal_clean.jpg'  0.54 0.24 0.88 0.55

# 7. 15.15.00.jpeg (Matte Forest Green Case + Slate Grey Cardholder)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00.jpeg' 'case_forest_green.jpg'        0.08 0.12 0.71 0.90
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00.jpeg' 'cardholder_slate_pebbled.jpg' 0.51 0.43 0.90 0.79

# 8. 15.15.00 (2).jpeg (Burgundy Set: Mushroom Polka Case + Gingham AirPods + Cardholder)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00 (2).jpeg' 'case_burgundy_mushroom.jpg'   0.40 0.28 0.82 0.91
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00 (2).jpeg' 'airpods_burgundy_gingham.jpg' 0.17 0.56 0.46 0.78
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00 (2).jpeg' 'cardholder_burgundy_set.jpg'  0.66 0.56 0.95 0.83

# 9. 15.15.00 (3).jpeg (Obsidian Black Case + Slate Grey Smooth Cardholder)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00 (3).jpeg' 'case_obsidian_black.jpg'    0.02 0.12 0.79 0.94
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00 (3).jpeg' 'cardholder_slate_smooth.jpg' 0.50 0.42 0.99 0.80

# 10. 15.15.00 (4).jpeg (Midnight Navy Case + Cognac Cardholder)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00 (4).jpeg' 'case_midnight_navy.jpg' 0.08 0.11 0.74 0.93
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00 (4).jpeg' 'cardholder_cognac.jpg'  0.48 0.39 0.96 0.80

# 11. 15.15.00 (5).jpeg (Espresso Pebbled Case + Obsidian Smooth Cardholder)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00 (5).jpeg' 'case_espresso_pebbled.jpg' 0.20 0.19 0.74 0.89
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.00 (5).jpeg' 'cardholder_black_smooth.jpg' 0.52 0.39 0.94 0.75

# 12. 15.15.01.jpeg (Plum Gold Case + Ivory Cream Cardholder)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01.jpeg' 'case_plum_gold.jpg'       0.07 0.21 0.75 0.84
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01.jpeg' 'cardholder_ivory_plum.jpg' 0.50 0.35 0.84 0.67

# 13. 15.15.01 (1).jpeg (Cream Smooth Case + Saddle Brown Smooth Cardholder)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01 (1).jpeg' 'case_cream_smooth.jpg'     0.08 0.22 0.64 0.85
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01 (1).jpeg' 'cardholder_saddle_smooth.jpg' 0.54 0.32 0.87 0.64

# 14. 15.15.01 (2).jpeg (Kale Bag Set)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01 (2).jpeg' 'case_olive_plaid_kale.jpg'  0.33 0.37 0.72 0.68
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01 (2).jpeg' 'cardholder_olive_kale.jpg'  0.67 0.65 0.89 0.89

# 15. 15.15.01 (3).jpeg (Moss Garden Set - excluding tumbler)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01 (3).jpeg' 'case_burgundy_crosshatch.jpg'     0.26 0.31 0.61 0.85
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01 (3).jpeg' 'airpods_burgundy_garden.jpg'      0.63 0.55 0.95 0.78
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01 (3).jpeg' 'cardholder_burgundy_saffiano.jpg' 0.54 0.69 0.82 0.88
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01 (3).jpeg' 'set_merlot_garden_clean.jpg'      0.26 0.28 0.98 0.92

# 16. 15.15.01 (4).jpeg (Bed Editorial - kept as full editorial frame)

# 17. 15.15.01 (5).jpeg (Olive Teddy Bear Case + Olive Cardholder)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01 (5).jpeg' 'case_olive_teddy.jpg'      0.05 0.21 0.71 0.92
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.01 (5).jpeg' 'cardholder_olive_duo.jpg'  0.60 0.19 0.96 0.65

# 18. 15.15.02 (2).jpeg (Teal Gingham Daisy Case + Teal Cardholder)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.02 (2).jpeg' 'case_teal_daisy.jpg'       0.04 0.25 0.71 0.89
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.02 (2).jpeg' 'cardholder_teal_daisy.jpg' 0.58 0.46 0.94 0.80

# 19. 15.15.02 (3).jpeg (Burgundy Smooth Cardholder from Tweed set)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.02 (3).jpeg' 'cardholder_burgundy_tweed.jpg' 0.54 0.35 0.89 0.68

# 20. 15.15.03 (1).jpeg (Cognac Smooth Cardholder from Corduroy set)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.03 (1).jpeg' 'cardholder_cognac_corduroy.jpg' 0.57 0.51 0.93 0.86

# 21. 15.15.03 (2).jpeg (High-res Denim + Mirror detail for Craftsmanship)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.15.03 (2).jpeg' 'detail_denim_mirror.jpg' 0.20 0.28 0.76 0.78

# 22. 15.14.55 (2).jpeg (Spiral staircase close-up of Butter Yellow Case & Clutch)
Save-Crop 'WhatsApp Image 2026-12-02 at 15.14.55 (2).jpeg' 'case_butter_cream_set.jpg' 0.43 0.35 0.62 0.48
