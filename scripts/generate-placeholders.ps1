# Generates placeholder brand assets for Adventures in Ecuador (AVE).
# Replace these files with real production assets before launch.
$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$imgDir = Join-Path $root 'public\images'
$mediaDir = Join-Path $root 'public\media'
New-Item -ItemType Directory -Force -Path $imgDir | Out-Null
New-Item -ItemType Directory -Force -Path $mediaDir | Out-Null

function New-Brush([System.Drawing.Color]$color) {
  return [System.Drawing.SolidBrush]::new($color)
}

function New-CenteredFormat {
  $sf = [System.Drawing.StringFormat]::new()
  $sf.Alignment = [System.Drawing.StringAlignment]::Center
  $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
  return $sf
}

$gold = [System.Drawing.Color]::FromArgb(255, 200, 168, 96)
$navy = [System.Drawing.Color]::FromArgb(255, 10, 22, 40)
$navyLight = [System.Drawing.Color]::FromArgb(255, 22, 38, 62)

# --- Logo (transparent PNG) ---
$logo = [System.Drawing.Bitmap]::new(240, 240)
$g = [System.Drawing.Graphics]::FromImage($logo)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias
$g.Clear([System.Drawing.Color]::Transparent)

$brush = New-Brush $gold
$peak = [System.Drawing.Point[]]@(
  [System.Drawing.Point]::new(55, 158),
  [System.Drawing.Point]::new(120, 28),
  [System.Drawing.Point]::new(185, 158),
  [System.Drawing.Point]::new(120, 92)
)
$g.FillPolygon($brush, $peak)

$font = [System.Drawing.Font]::new('Georgia', 58, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$sf = New-CenteredFormat
$textRect = [System.Drawing.RectangleF]::new(0, 150, 240, 90)
$g.DrawString('AVE', $font, $brush, $textRect, $sf)

$logo.Save((Join-Path $imgDir 'ave-logo.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$logo.Dispose()

# --- Poster (JPEG) ---
$w = 1280
$h = 720
$poster = [System.Drawing.Bitmap]::new($w, $h)
$g2 = [System.Drawing.Graphics]::FromImage($poster)
$g2.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g2.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

$rect = [System.Drawing.Rectangle]::new(0, 0, $w, $h)
$grad = [System.Drawing.Drawing2D.LinearGradientBrush]::new($rect, $navyLight, $navy, 90)
$g2.FillRectangle($grad, $rect)

$mBrush = New-Brush ([System.Drawing.Color]::FromArgb(255, 15, 31, 52))
$silhouette = [System.Drawing.Point[]]@(
  [System.Drawing.Point]::new(0, 720),
  [System.Drawing.Point]::new(220, 420),
  [System.Drawing.Point]::new(420, 580),
  [System.Drawing.Point]::new(640, 300),
  [System.Drawing.Point]::new(900, 620),
  [System.Drawing.Point]::new(1280, 380),
  [System.Drawing.Point]::new(1280, 720)
)
$g2.FillPolygon($mBrush, $silhouette)

$goldBrush = New-Brush $gold
$titleFont = [System.Drawing.Font]::new('Georgia', 128, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$subFont = [System.Drawing.Font]::new('Georgia', 46, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$sf2 = New-CenteredFormat
$g2.DrawString('CIMA', $titleFont, $goldBrush, [System.Drawing.RectangleF]::new(0, 170, $w, 160), $sf2)
$g2.DrawString('CHIMBORAZO', $subFont, $goldBrush, [System.Drawing.RectangleF]::new(0, 360, $w, 80), $sf2)

$poster.Save((Join-Path $imgDir 'cima-poster.jpg'), [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g2.Dispose()
$poster.Dispose()
$grad.Dispose()

# --- Hero background (chimborazo-hero.jpg) ---
$hw = 1600
$hh = 1000
$heroBmp = [System.Drawing.Bitmap]::new($hw, $hh)
$gh = [System.Drawing.Graphics]::FromImage($heroBmp)
$gh.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$gh.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

$heroRect = [System.Drawing.Rectangle]::new(0, 0, $hw, $hh)
$snowTop = [System.Drawing.Color]::FromArgb(255, 166, 190, 214)
$slateBottom = [System.Drawing.Color]::FromArgb(255, 46, 62, 84)
$heroGrad = [System.Drawing.Drawing2D.LinearGradientBrush]::new($heroRect, $snowTop, $slateBottom, 90)
$gh.FillRectangle($heroGrad, $heroRect)

$snowBrush = New-Brush ([System.Drawing.Color]::FromArgb(255, 238, 244, 250))
$heroPeaks = [System.Drawing.Point[]]@(
  [System.Drawing.Point]::new(0, 1000),
  [System.Drawing.Point]::new(240, 520),
  [System.Drawing.Point]::new(430, 720),
  [System.Drawing.Point]::new(640, 380),
  [System.Drawing.Point]::new(880, 660),
  [System.Drawing.Point]::new(1120, 300),
  [System.Drawing.Point]::new(1360, 640),
  [System.Drawing.Point]::new(1600, 420),
  [System.Drawing.Point]::new(1600, 1000)
)
$gh.FillPolygon($snowBrush, $heroPeaks)

$heroBmp.Save((Join-Path $imgDir 'chimborazo-hero.jpg'), [System.Drawing.Imaging.ImageFormat]::Jpeg)
$gh.Dispose()
$heroBmp.Dispose()
$heroGrad.Dispose()

# --- English key art poster (cima-poster-en.jpg, portrait 3:4) ---
$pw = 900
$ph = 1200
$enPoster = [System.Drawing.Bitmap]::new($pw, $ph)
$ge = [System.Drawing.Graphics]::FromImage($enPoster)
$ge.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$ge.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

$enRect = [System.Drawing.Rectangle]::new(0, 0, $pw, $ph)
$enGrad = [System.Drawing.Drawing2D.LinearGradientBrush]::new($enRect, $navyLight, $navy, 90)
$ge.FillRectangle($enGrad, $enRect)

$enMountainBrush = New-Brush ([System.Drawing.Color]::FromArgb(255, 16, 34, 56))
$enPeaks = [System.Drawing.Point[]]@(
  [System.Drawing.Point]::new(0, 1200),
  [System.Drawing.Point]::new(160, 720),
  [System.Drawing.Point]::new(300, 900),
  [System.Drawing.Point]::new(450, 560),
  [System.Drawing.Point]::new(620, 820),
  [System.Drawing.Point]::new(900, 620),
  [System.Drawing.Point]::new(900, 1200)
)
$ge.FillPolygon($enMountainBrush, $enPeaks)

$enGold = New-Brush $gold
$enTitleFont = [System.Drawing.Font]::new('Georgia', 140, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$enSubFont = [System.Drawing.Font]::new('Georgia', 52, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$enTagFont = [System.Drawing.Font]::new('Georgia', 30, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$sfEn = New-CenteredFormat
$ge.DrawString('CIMA', $enTitleFont, $enGold, [System.Drawing.RectangleF]::new(0, 300, $pw, 200), $sfEn)
$ge.DrawString('CHIMBORAZO', $enSubFont, $enGold, [System.Drawing.RectangleF]::new(0, 560, $pw, 90), $sfEn)
$ge.DrawString('CINEMATIC DOCUMENTARY SERIES', $enTagFont, $enGold, [System.Drawing.RectangleF]::new(0, 720, $pw, 60), $sfEn)
$ge.DrawString('12 EXPEDITIONS', $enTagFont, $enGold, [System.Drawing.RectangleF]::new(0, 790, $pw, 60), $sfEn)

$enPoster.Save((Join-Path $imgDir 'cima-poster-en.jpg'), [System.Drawing.Imaging.ImageFormat]::Jpeg)
$ge.Dispose()
$enPoster.Dispose()
$enGrad.Dispose()

# --- Soundtrack artwork (el-peso-de-la-cima-poster.jpg, square) ---
$aw = 800
$ah = 800
$art = [System.Drawing.Bitmap]::new($aw, $ah)
$ga = [System.Drawing.Graphics]::FromImage($art)
$ga.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$ga.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

$artRect = [System.Drawing.Rectangle]::new(0, 0, $aw, $ah)
$artGrad = [System.Drawing.Drawing2D.LinearGradientBrush]::new($artRect, $navyLight, $navy, 90)
$ga.FillRectangle($artGrad, $artRect)

$artMountain = New-Brush ([System.Drawing.Color]::FromArgb(255, 18, 36, 60))
$artPeaks = [System.Drawing.Point[]]@(
  [System.Drawing.Point]::new(0, 800),
  [System.Drawing.Point]::new(200, 460),
  [System.Drawing.Point]::new(400, 620),
  [System.Drawing.Point]::new(560, 380),
  [System.Drawing.Point]::new(720, 520),
  [System.Drawing.Point]::new(800, 400),
  [System.Drawing.Point]::new(800, 800)
)
$ga.FillPolygon($artMountain, $artPeaks)

$artGold = New-Brush $gold
$artTitleFont = [System.Drawing.Font]::new('Georgia', 54, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$artSubFont = [System.Drawing.Font]::new('Georgia', 26, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$sfArt = New-CenteredFormat
$ga.DrawString('EL PESO DE LA CIMA', $artTitleFont, $artGold, [System.Drawing.RectangleF]::new(20, 270, 760, 80), $sfArt)
$ga.DrawString('BANDA SONORA OFICIAL', $artSubFont, $artGold, [System.Drawing.RectangleF]::new(20, 370, 760, 60), $sfArt)

$art.Save((Join-Path $mediaDir 'el-peso-de-la-cima-poster.jpg'), [System.Drawing.Imaging.ImageFormat]::Jpeg)
$ga.Dispose()
$art.Dispose()
$artGrad.Dispose()

# --- Theme video (cima-theme.mp4 — empty placeholder; drop in the real MP4) ---
[System.IO.File]::WriteAllBytes((Join-Path $mediaDir 'cima-theme.mp4'), [byte[]]@())

# --- Music (silent MP3 placeholder) ---
$frame = [byte[]]@(0xFF, 0xFB, 0x90, 0x64)
$frameCount = 180
$ms = [System.IO.MemoryStream]::new()
for ($i = 0; $i -lt $frameCount; $i++) {
  $ms.Write($frame, 0, $frame.Length)
  $zeroes = [byte[]]::new(413)
  $ms.Write($zeroes, 0, $zeroes.Length)
}
[System.IO.File]::WriteAllBytes((Join-Path $mediaDir 'cima-music.mp3'), $ms.ToArray())
$ms.Dispose()

# --- Teaser video (empty placeholder) ---
[System.IO.File]::WriteAllBytes((Join-Path $mediaDir 'cima-teaser.mp4'), [byte[]]@())

Write-Output 'Placeholder assets generated.'