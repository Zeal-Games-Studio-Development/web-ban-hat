$images = @(
"generated_images/macadamia_nuts_premium_1774604251078.png",
"generated_images/nuts_product_jar_1774604078431.png",
"generated_images/granola_energy_bars_1774604300629.png",
"generated_images/granola_breakfast_banner_1774604092955.png",
"generated_images/mixed_nuts_splash_1774604108074.png",
"generated_images/blog_granola_recipe_modern_1774604858882.png",
"generated_images/nuts_banner_organic_1774604062133.png",
"generated_images/premium_combo_gift_box_1774604843243.png",
"generated_images/almond_butter_jar_1774604268783.png",
"generated_images/spicy_cashews_bowl_1774604286058.png",
"generated_images/about_us_roasting_process_1774604825934.png"
)

$files = Get-ChildItem -Path "d:\Project\hat_dinh_duong_web\*.html" -Exclude "index.html"
$imgIndex = 0

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    
    while ($content -match '(?s)(<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>.*?</div>)') {
        $img = $images[$imgIndex % $images.Length]
        $replacement = "<img src=`"$img`" style=`"width:100%;height:100%;object-fit:cover;`">"
        
        $regex = [regex]'(?s)<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>.*?</div>'
        $content = $regex.Replace($content, $replacement, 1)
        
        $imgIndex++
    }
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
}
