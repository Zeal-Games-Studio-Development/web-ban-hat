$files = Get-ChildItem -Path "d:\Project\hat_dinh_duong_web\*.html" -Exclude "index.html"
foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    
    # Very basic replace based on common emojis we know are in the source
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*🥜\s*</div>', '<img src="generated_images/macadamia_nuts_premium_1774604251078.png" alt="Hạt Macadamia Nứt Vỏ" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*🌰\s*</div>', '<img src="generated_images/nuts_product_jar_1774604078431.png" alt="Hạt Óc Chó Chile" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*🌾\s*</div>', '<img src="generated_images/granola_energy_bars_1774604300629.png" alt="Granola Mix 5 Loại Hạt" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*🥗\s*</div>', '<img src="generated_images/granola_breakfast_banner_1774604092955.png" alt="Ăn Hạt Đúng Cách" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*📝\s*</div>', '<img src="generated_images/mixed_nuts_splash_1774604108074.png" alt="Top 10 Loại Hạt Tốt Nhất" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*💡\s*</div>', '<img src="generated_images/blog_granola_recipe_modern_1774604858882.png" alt="Công Thức Granola Homemade" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*🌿\s*</div>', '<img src="generated_images/nuts_banner_organic_1774604062133.png" alt="Organic Banner" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*🎁\s*</div>', '<img src="generated_images/premium_combo_gift_box_1774604843243.png" alt="Gift Combo Box" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*🌻\s*</div>', '<img src="generated_images/almond_butter_jar_1774604268783.png" alt="Almond Butter" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*🌱\s*</div>', '<img src="generated_images/farm_origin_nuts_banner_1774604442139.png" alt="Farm Origin" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*💪\s*</div>', '<img src="generated_images/fitness_granola_banner_1774604428620.png" alt="Fitness Granola" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*😋\s*</div>', '<img src="generated_images/spicy_cashews_bowl_1774604286058.png" alt="Spicy Cashews" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*🏢\s*</div>', '<img src="generated_images/about_us_roasting_process_1774604825934.png" alt="Roasting Process" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*🏆\s*</div>', '<img src="generated_images/premium_nut_gift_banner_1774604411084.png" alt="Premium Gift" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>\s*👥\s*</div>', '<img src="generated_images/flash_sale_nuts_banner_1774604393605.png" alt="Flash Sale" style="width:100%;height:100%;object-fit:cover;">'
    $content = $content -replace '<div[^>]*class="[^"]*placeholder-img[^"]*"[^>]*>.*?</div>', '<img src="generated_images/homepage_hero_organic_1774604808875.png" alt="Hạt Sạch" style="width:100%;height:100%;object-fit:cover;">'

    Set-Content -Path $file.FullName -Value $content -Encoding UTF8
}
