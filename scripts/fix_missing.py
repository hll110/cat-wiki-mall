"""
补下载失败的品种图片
"""
import urllib.request
import os
import time
import ssl
import sys

if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8')

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

OUTPUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "images", "cats")

# 失败品种 -> 备用 photo ID
FIXES = [
    ("exotic_shorthair", "1583337130417-13571c44d4b6"),
    ("colorpoint_shorthair", "1568043210943-a09bb079d974"),
    ("nebelung", "1503777119540-ce54b6f40151"),
    ("chausie", "1568542383922-baf5eaf5e5b6"),
    ("serengeti", "1517451330360-320c4f3f6e70"),
    ("donskoy", "1548847149-780952385e79"),
    ("peterbald", "1535925244394-6c3b6a5788e9"),
    ("sokoke", "1517451330360-320c4f3f6e70"),
    ("sacred_birman", "1568043210943-a09bb079d974"),
    ("russian_white", "1503777119540-ce54b6f40151"),
    ("foreign_white", "1583337130417-13571c44d4b6"),
    ("korn_ja", "1568542383922-baf5eaf5e5b6"),
    ("wichienmaat", "1535925244394-6c3b6a5788e9"),
    ("alpine_rex", "1548847149-780952385e79"),
    ("oriental_bicolor", "1583337130417-13571c44d4b6"),
    ("colorpoint_long", "1568043210943-a09bb079d974"),
]

def download(photo_id, filepath):
    url = f"https://images.unsplash.com/photo-{photo_id}?w=800&q=80"
    try:
        req = urllib.request.Request(url, headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "Accept": "image/*,*/*;q=0.8",
        })
        with urllib.request.urlopen(req, context=ctx, timeout=30) as resp:
            data = resp.read()
            if len(data) > 5000:
                with open(filepath, "wb") as f:
                    f.write(data)
                return True
    except Exception as e:
        print(f"  err: {e}")
    return False

success = 0
for key, photo_id in FIXES:
    filepath = os.path.join(OUTPUT_DIR, f"{key}.jpg")
    if os.path.exists(filepath) and os.path.getsize(filepath) > 5000:
        print(f"skip {key}")
        success += 1
        continue

    print(f"{key}...", end=" ")
    if download(photo_id, filepath):
        print(f"OK ({os.path.getsize(filepath)//1024}KB)")
        success += 1
    else:
        print("FAIL")
    time.sleep(1)

print(f"\nFixed: {success}/{len(FIXES)}")
total_imgs = len([f for f in os.listdir(OUTPUT_DIR) if f.endswith('.jpg')])
print(f"Total images: {total_imgs}")
