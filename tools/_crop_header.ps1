Add-Type -AssemblyName System.Drawing
$src = 'D:\working\Collection of works\public\portfolio\screen-workbench-portfolio.png'
$dst = 'D:\working\Collection of works\public\portfolio\screen-workbench-brand-crop.png'
$img = [System.Drawing.Bitmap]::FromFile($src)
$rect = New-Object System.Drawing.Rectangle(0,0,240,70)
$crop = $img.Clone($rect, $img.PixelFormat)
$crop.Save($dst,[System.Drawing.Imaging.ImageFormat]::Png)
$crop.Dispose()
$img.Dispose()
