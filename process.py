import os
import base64
import re
from bs4 import BeautifulSoup

html_path = '/Users/ankitkumar/Downloads/ancient-star-astrology.html'
out_dir = '/Users/ankitkumar/.gemini/antigravity/scratch/ancient-star-astrology'

# Create dirs
os.makedirs(f'{out_dir}/css', exist_ok=True)
os.makedirs(f'{out_dir}/js', exist_ok=True)
os.makedirs(f'{out_dir}/images', exist_ok=True)

with open(html_path, 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

# Extract CSS
styles = soup.find_all('style')
css_content = ''
for s in styles:
    if s.string:
        css_content += s.string + '\n'
    s.extract()

if css_content:
    with open(f'{out_dir}/css/style.css', 'w', encoding='utf-8') as f:
        f.write(css_content)
    
    # Add link tag
    link_tag = soup.new_tag('link', rel="stylesheet", href="css/style.css")
    soup.head.append(link_tag)

# Extract JS
scripts = soup.find_all('script')
js_content = ''
for s in scripts:
    if not s.has_attr('src'):
        if s.string:
            js_content += s.string + '\n'
        s.extract()

if js_content:
    with open(f'{out_dir}/js/script.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    # Add script tag
    script_tag = soup.new_tag('script', src="js/script.js")
    soup.body.append(script_tag)

# Extract Images
imgs = soup.find_all('img')
img_counter = 1
for img in imgs:
    src = img.get('src')
    if src and src.startswith('data:image/'):
        # Extract base64
        # Format: data:image/jpeg;base64,/9j/4AAQ...
        try:
            header, encoded = src.split(',', 1)
            # determine extension
            ext = 'png'
            if 'jpeg' in header or 'jpg' in header:
                ext = 'jpg'
            elif 'gif' in header:
                ext = 'gif'
            elif 'svg' in header:
                ext = 'svg'
            
            img_filename = f'image_{img_counter}.{ext}'
            img_path = f'{out_dir}/images/{img_filename}'
            
            # decode and save
            with open(img_path, 'wb') as img_f:
                img_f.write(base64.b64decode(encoded))
            
            # Update src in html
            img['src'] = f'images/{img_filename}'
            img_counter += 1
        except Exception as e:
            print(f"Failed to process image {img_counter}: {e}")

# Save new HTML
with open(f'{out_dir}/index.html', 'w', encoding='utf-8') as f:
    f.write(str(soup))
print("Extraction complete!")
