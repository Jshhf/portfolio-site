Add-Type -AssemblyName System.Drawing
$src = 'D:\working\Collection of works\public\portfolio\screen-login-portfolio.png'
$dst = 'D:\working\Collection of works\public\portfolio\screen-login-brand-crop.png'
$img = [System.Drawing.Bitmap]::FromFile($src)
$rect = New-Object System.Drawing.Rectangle(980,130,320,110)
$crop = $img.Clone($rect, $img.PixelFormat)
$crop.Save($dst,[System.Drawing.Imaging.ImageFormat]::Png)
$crop.Dispose()
$img.Dispose()
