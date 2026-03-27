$files = Get-ChildItem -Path "d:\Project\hat_dinh_duong_web\*.html"
$json = Get-Content -Path "d:\Project\hat_dinh_duong_web\emoji_map.json" -Raw -Encoding UTF8 | ConvertFrom-Json

$cdn_link = '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">'

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    
    # Add CDN right before </head> if not present
    if ($content -notmatch 'font-awesome/6\.4\.0') {
        $content = $content -replace '</head>', "$cdn_link`n  </head>"
    }

    # Iterate over properties of json
    foreach ($property in $json.psobject.properties) {
        $key = $property.Name
        $value = $property.Value
        $content = $content.Replace($key, $value)
    }
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
}
