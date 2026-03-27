import os
import re
import glob

# Images mapping
emoji_map = {
    '🥜': 'macadamia_nuts_premium_1774604251078.png',
    '🌰': 'nuts_product_jar_1774604078431.png',
    '🌾': 'granola_energy_bars_1774604300629.png',
    '🥗': 'granola_breakfast_banner_1774604092955.png',
    '📝': 'mixed_nuts_splash_1774604108074.png',
    '💡': 'blog_granola_recipe_modern_1774604858882.png',
    '🌿': 'nuts_banner_organic_1774604062133.png',
    '🎁': 'premium_combo_gift_box_1774604843243.png',
    '🌻': 'almond_butter_jar_1774604268783.png',
    '🌱': 'farm_origin_nuts_banner_1774604442139.png',
    '💪': 'fitness_granola_banner_1774604428620.png',
    '😋': 'spicy_cashews_bowl_1774604286058.png',
    '🏢': 'about_us_roasting_process_1774604825934.png',
    '🏆': 'premium_nut_gift_banner_1774604411084.png',
    '👥': 'flash_sale_nuts_banner_1774604393605.png'
}

default_img = 'nuts_product_jar_1774604078431.png'

# Regex pattern to find the placeholder div
# <div class="placeholder-img" ...>EMOJI</div>
# <div class="hero-image-main placeholder-img" ...>EMOJI</div>
pattern = re.compile(r'<div\s+class="[^"]*placeholder-img[^"]*"[^>]*>(.*?)</div>', re.DOTALL)

def replacer(match):
    content = match.group(1).strip()
    img_name = emoji_map.get(content, default_img)
    # Return standard image tag
    # Preserving the class might not be needed if we style the img directly, but let's just make it fill the container
    return f'<img src="generated_images/{img_name}" alt="{content} image" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" class="injected-img">'

html_files = glob.glob('*.html')
for file in html_files:
    if file == 'index.html':
        continue # Already customized manually
        
    with open(file, 'r', encoding='utf-8') as f:
        html = f.read()

    new_html = pattern.sub(replacer, html)
    
    # Also replace some specific div backgrounds if any, e.g. <div class="hero-bg">
    # Actually, the user wants us to replace all placeholders.
    # In combo-qua-tang.html there might be large placeholders.

    with open(file, 'w', encoding='utf-8') as f:
        f.write(new_html)

print("Replacement complete for all HTML files.")
