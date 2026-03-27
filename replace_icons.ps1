$files = Get-ChildItem -Path "d:\Project\hat_dinh_duong_web\*.html"

$cdn_link = '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">'

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    
    # Add CDN if not present
    if ($content -notmatch 'font-awesome/6\.4\.0') {
        $content = $content -replace '</head>', "$cdn_link`n  </head>"
    }

    # Replace emojis
    $replacements = @{
        '🥜' = '<i class="fa-solid fa-seedling"></i>'
        '🌰' = '<i class="fa-solid fa-leaf"></i>'
        '🌻' = '<i class="fa-solid fa-sun"></i>'
        '🌾' = '<i class="fa-solid fa-wheat-awn"></i>'
        '🌿' = '<i class="fa-solid fa-leaf" style="color:#6B8E23;"></i>'
        '🌱' = '<i class="fa-solid fa-seedling" style="color:#6B8E23;"></i>'
        '⭐⭐⭐⭐⭐' = '<i class="fa-solid fa-star" style="color:#FFD43B;"></i><i class="fa-solid fa-star" style="color:#FFD43B;"></i><i class="fa-solid fa-star" style="color:#FFD43B;"></i><i class="fa-solid fa-star" style="color:#FFD43B;"></i><i class="fa-solid fa-star" style="color:#FFD43B;"></i>'
        '⭐' = '<i class="fa-solid fa-star" style="color:#FFD43B;"></i>'
        '💪' = '<i class="fa-solid fa-dumbbell"></i>'
        '📦' = '<i class="fa-solid fa-box-open"></i>'
        '🔍' = '<i class="fa-solid fa-magnifying-glass"></i>'
        '🛒' = '<i class="fa-solid fa-cart-shopping"></i>'
        '📞' = '<i class="fa-solid fa-phone"></i>'
        '📍' = '<i class="fa-solid fa-location-dot"></i>'
        '💬' = '<i class="fa-regular fa-comment-dots"></i>'
        '📧' = '<i class="fa-regular fa-envelope"></i>'
        '📘' = '<i class="fa-brands fa-facebook"></i>'
        '📷' = '<i class="fa-brands fa-instagram"></i>'
        '🎵' = '<i class="fa-brands fa-tiktok"></i>'
        '🛍' = '<i class="fa-solid fa-store"></i>'
        '📅' = '<i class="fa-regular fa-calendar"></i>'
        '⏱' = '<i class="fa-regular fa-clock"></i>'
        '🎨' = '<i class="fa-solid fa-palette"></i>'
        '📝' = '<i class="fa-solid fa-pen-nib"></i>'
        '🥗' = '<i class="fa-solid fa-bowl-food"></i>'
        '💡' = '<i class="fa-solid fa-lightbulb"></i>'
        '🎁' = '<i class="fa-solid fa-gift"></i>'
        '🏢' = '<i class="fa-solid fa-building"></i>'
        '🏆' = '<i class="fa-solid fa-trophy"></i>'
        '👥' = '<i class="fa-solid fa-users"></i>'
        '😋' = '<i class="fa-solid fa-face-smile-beam"></i>'
    }

    foreach ($key in $replacements.Keys) {
        $content = $content.Replace($key, $replacements[$key])
    }
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
}
