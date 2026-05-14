$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$workspace = "D:\working\Collection of works"
$sourceDir = "D:\Users\Lenovo\Pictures\Screenshots"
$outputDir = Join-Path $workspace "public\portfolio"

New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

function Get-Font {
  param(
    [string]$Name,
    [float]$Size,
    [System.Drawing.FontStyle]$Style = [System.Drawing.FontStyle]::Regular
  )

  return New-Object System.Drawing.Font($Name, $Size, $Style, [System.Drawing.GraphicsUnit]::Pixel)
}

function Join-CodePoints {
  param(
    [int[]]$Codes
  )

  return [string]::Concat(($Codes | ForEach-Object { [char]$_ }))
}

function Draw-BrandMark {
  param(
    [System.Drawing.Graphics]$Graphics,
    [float]$X,
    [float]$Y,
    [float]$Size,
    [System.Drawing.Color]$Accent
  )

  $circleBrush = New-Object System.Drawing.SolidBrush($Accent)
  $whitePen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, [float]($Size * 0.08))
  $whitePen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $whitePen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round

  $Graphics.FillEllipse($circleBrush, $X, $Y, $Size, $Size)

  $barLeft = $X + $Size * 0.24
  $barRight = $X + $Size * 0.76
  $barTop = $Y + $Size * 0.26
  $step = $Size * 0.14

  0..2 | ForEach-Object {
    $lineY = $barTop + $step * $_
    $Graphics.DrawLine($whitePen, $barLeft, $lineY, $barRight, $lineY)
  }

  $Graphics.DrawArc(
    $whitePen,
    $X + $Size * 0.2,
    $Y + $Size * 0.44,
    $Size * 0.6,
    $Size * 0.26,
    200,
    140
  )

  $circleBrush.Dispose()
  $whitePen.Dispose()
}

function Draw-BrandHeader {
  param(
    [System.Drawing.Graphics]$Graphics,
    [float]$X,
    [float]$Y,
    [float]$Scale,
    [System.Drawing.Color]$TextColor
  )

  $accent = [System.Drawing.Color]::FromArgb(246, 164, 0)
  $title = Join-CodePoints @(39184, 24207, 28857, 39184, 24179, 21488)
  $titleFont = Get-Font -Name "Microsoft YaHei UI" -Size ([float](17 * $Scale)) -Style Bold
  $titleBrush = New-Object System.Drawing.SolidBrush($TextColor)

  Draw-BrandMark -Graphics $Graphics -X $X -Y ($Y + 2 * $Scale) -Size ([float](34 * $Scale)) -Accent $accent
  $Graphics.DrawString($title, $titleFont, $titleBrush, [float]($X + 44 * $Scale), [float]($Y + 7 * $Scale))

  $titleFont.Dispose()
  $titleBrush.Dispose()
}

function Draw-BrandLogin {
  param(
    [System.Drawing.Graphics]$Graphics,
    [float]$X,
    [float]$Y,
    [float]$Scale
  )

  $accent = [System.Drawing.Color]::FromArgb(246, 164, 0)
  $title = Join-CodePoints @(39184, 24207, 28857, 39184, 24179, 21488)
  $subtitle = Join-CodePoints @(22806, 21334, 19994, 21153, 31649, 29702, 31995, 32479)
  $titleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(61, 72, 82))
  $subBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(107, 114, 128))
  $titleFont = Get-Font -Name "Microsoft YaHei UI" -Size ([float](24 * $Scale)) -Style Bold
  $subFont = Get-Font -Name "Microsoft YaHei UI" -Size ([float](12 * $Scale))

  Draw-BrandMark -Graphics $Graphics -X $X -Y $Y -Size ([float](48 * $Scale)) -Accent $accent
  $Graphics.DrawString($title, $titleFont, $titleBrush, [float]($X + 58 * $Scale), [float]($Y + 1 * $Scale))
  $Graphics.DrawString($subtitle, $subFont, $subBrush, [float]($X + 60 * $Scale), [float]($Y + 32 * $Scale))

  $titleBrush.Dispose()
  $subBrush.Dispose()
  $titleFont.Dispose()
  $subFont.Dispose()
}

function Edit-HeaderScreenshot {
  param(
    [string]$InputPath,
    [string]$OutputPath
  )

  $bitmap = [System.Drawing.Bitmap]::FromFile($InputPath)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

  $headerColor = $bitmap.GetPixel(24, 20)
  $coverBrush = New-Object System.Drawing.SolidBrush($headerColor)
  $graphics.FillRectangle($coverBrush, 0, 0, 206, 66)
  Draw-BrandHeader -Graphics $graphics -X 24 -Y 10 -Scale 0.9 -TextColor ([System.Drawing.Color]::FromArgb(52, 52, 52))

  $coverBrush.Dispose()
  $graphics.Dispose()
  $bitmap.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
}

function Edit-LoginScreenshot {
  param(
    [string]$InputPath,
    [string]$OutputPath
  )

  $bitmap = [System.Drawing.Bitmap]::FromFile($InputPath)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

  $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $graphics.FillRectangle($whiteBrush, 982, 132, 288, 94)
  Draw-BrandLogin -Graphics $graphics -X 998 -Y 148 -Scale 1

  $whiteBrush.Dispose()
  $graphics.Dispose()
  $bitmap.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
}

function Copy-Screenshot {
  param(
    [string]$InputPath,
    [string]$OutputPath
  )

  Copy-Item -Force -LiteralPath $InputPath -Destination $OutputPath
}

$targets = @(
  @{
    Action = "editHeader"
    Input = Join-Path $sourceDir "Screenshot 2026-05-14 153419.png"
    Output = Join-Path $outputDir "screen-workbench-portfolio.png"
  },
  @{
    Action = "editLogin"
    Input = Join-Path $sourceDir "Screenshot 2026-05-14 153726.png"
    Output = Join-Path $outputDir "screen-login-portfolio.png"
  },
  @{
    Action = "copy"
    Input = Join-Path $sourceDir "Screenshot 2026-05-14 153550.png"
    Output = Join-Path $outputDir "screen-orders-portfolio.png"
  },
  @{
    Action = "copy"
    Input = Join-Path $sourceDir "Screenshot 2026-05-14 153555.png"
    Output = Join-Path $outputDir "screen-setmeals-portfolio.png"
  },
  @{
    Action = "copy"
    Input = Join-Path $sourceDir "Screenshot 2026-05-14 153601.png"
    Output = Join-Path $outputDir "screen-dishes-portfolio.png"
  },
  @{
    Action = "copy"
    Input = Join-Path $sourceDir "Screenshot 2026-05-14 153606.png"
    Output = Join-Path $outputDir "screen-categories-portfolio.png"
  },
  @{
    Action = "copy"
    Input = Join-Path $sourceDir "Screenshot 2026-05-14 153617.png"
    Output = Join-Path $outputDir "screen-employees-portfolio.png"
  }
)

foreach ($target in $targets) {
  switch ($target.Action) {
    "editHeader" { Edit-HeaderScreenshot -InputPath $target.Input -OutputPath $target.Output }
    "editLogin" { Edit-LoginScreenshot -InputPath $target.Input -OutputPath $target.Output }
    "copy" { Copy-Screenshot -InputPath $target.Input -OutputPath $target.Output }
  }
}

Write-Output "Processed screenshots written to $outputDir"
