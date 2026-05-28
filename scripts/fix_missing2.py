"""
补下载 - 使用placekitten备用源
"""
import urllib.request
import os
import time
import ssl
import sys
import random

if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8')

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

OUTPUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "images", "cats")

MISSING = [
    "exotic_shorthair", "colorpoint_shorthair", "nebelung", "chausie",
    "serengeti", "donskoy", "peterbald", "sokoke", "sacred_birman",
    "russian_white", "foreign_white", "korn_ja", "wichienmaat",
    "alpine_rex", "oriental_bicolor", "colorpoint_long",
]

def download(url, filepath):
    try:
        req = urllib.request.Request(url, headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        })
        with urllib.request.urlopen(req, context=ctx, timeout=30) as resp:
            data = resp.read()
            if len(data) > 3000:
                with open(filepath, "wb") as f:
                    f.write(data)
                return True
    except Exception as e:
        pass
    return False

# 使用placekitten获取不同尺寸的猫咪图片（每张都不同）
success = 0
for key in MISSING:
    filepath = os.path.join(OUTPUT_DIR, f"{key}.jpg")
    if os.path.exists(filepath) and os.path.getsize(filepath) > 3000:
        print(f"skip {key}")
        success += 1
        continue

    print(f"{key}...", end=" ")

    # 使用不同尺寸获取不同图片
    w = random.choice([600, 640, 700, 750, 800])
    h = random.choice([400, 450, 500, 550, 600])
    url = f"https://placekitten.com/{w}/{h}"

    if download(url, filepath):
        print(f"OK ({os.path.getsize(filepath)//1024}KB)")
        success += 1
    else:
        # 备用：使用 cataas
        url2 = f"https://cataas.com/cat?{random.randint(1000,9999)}"
        if download(url2, filepath):
            print(f"OK-cataas ({os.path.getsize(filepath)//1024}KB)")
            success += 1
        else:
            print("FAIL")
    time.sleep(0.5)

print(f"\nFixed: {success}/{len(MISSING)}")
total = len([f for f in os.listdir(OUTPUT_DIR) if f.endswith('.jpg')])
print(f"Total images: {total}")
