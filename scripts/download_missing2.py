"""
使用 Unsplash Source 下载缺失猫咪图片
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

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
OUTPUT_DIR = os.path.join(PROJECT_DIR, "images", "cats")

# 使用 Unsplash Source 服务（无需API key）
MISSING = [
    ("bengal", "https://images.unsplash.com/photo-1615497001839-b0a0eac3274c?w=800&q=80"),
    ("sphynx", "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=800&q=80"),
    ("norwegian_forest", "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=800&q=80"),
    ("cornish_rex", "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=800&q=80"),
    ("dragon_li", "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&q=80"),
]

def download(url, filepath, retries=3):
    for i in range(retries):
        try:
            req = urllib.request.Request(url, headers={
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                "Accept": "image/webp,image/apng,image/*,*/*;q=0.8",
                "Accept-Language": "en-US,en;q=0.9",
            })
            with urllib.request.urlopen(req, context=ctx, timeout=30) as resp:
                data = resp.read()
                if len(data) > 5000:
                    with open(filepath, "wb") as f:
                        f.write(data)
                    return True
                else:
                    print(f"  too small: {len(data)}B")
        except Exception as e:
            print(f"  retry {i+1}: {e}")
            time.sleep(2)
    return False

os.makedirs(OUTPUT_DIR, exist_ok=True)

success = 0
for key, url in MISSING:
    filepath = os.path.join(OUTPUT_DIR, f"{key}.jpg")
    if os.path.exists(filepath) and os.path.getsize(filepath) > 10000:
        print(f"OK {key} - exists")
        success += 1
        continue

    print(f"Downloading {key}...")
    if download(url, filepath):
        size = os.path.getsize(filepath)
        print(f"  OK ({size // 1024}KB)")
        success += 1
    else:
        print(f"  FAIL")
    time.sleep(1)

print(f"\nDone: {success}/{len(MISSING)}")

# 列出最终结果
print(f"\nAll images:")
for f in sorted(os.listdir(OUTPUT_DIR)):
    fp = os.path.join(OUTPUT_DIR, f)
    size = os.path.getsize(fp)
    print(f"  {'OK' if size > 5000 else 'SMALL'} {f} ({size // 1024}KB)")
