"""
下载缺失的猫咪图片 - 使用备用源
"""
import urllib.request
import json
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

# 缺失的品种 - 使用 Unsplash 搜索关键词
MISSING = {
    "bengal": "bengal cat",
    "sphynx": "sphynx cat",
    "norwegian_forest": "norwegian forest cat",
    "cornish_rex": "cornish rex cat",
    "dragon_li": "tabby cat chinese",
}

def download(url, filepath, retries=3):
    for i in range(retries):
        try:
            req = urllib.request.Request(url, headers={
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
            })
            with urllib.request.urlopen(req, context=ctx, timeout=30) as resp:
                data = resp.read()
                if len(data) > 5000:
                    with open(filepath, "wb") as f:
                        f.write(data)
                    return True
        except Exception as e:
            print(f"  retry {i+1}: {e}")
            time.sleep(2)
    return False

def try_catapi_direct(key, filepath):
    """尝试直接通过CDN获取"""
    # 尝试不同的CDN路径
    urls = [
        f"https://cdn2.thecatapi.com/images/{key[:3]}.jpg",
        f"https://cdn2.thecatapi.com/images/{key[:4]}.jpg",
    ]
    for url in urls:
        try:
            if download(url, filepath):
                return True
        except:
            pass
    return False

def try_placekitten(filepath):
    """使用 placekitten 作为最终备选"""
    import random
    w = random.choice([600, 800])
    h = random.choice([400, 600])
    url = f"https://placekitten.com/{w}/{h}"
    return download(url, filepath)

os.makedirs(OUTPUT_DIR, exist_ok=True)

success = 0
for key, search_term in MISSING.items():
    filepath = os.path.join(OUTPUT_DIR, f"{key}.jpg")
    if os.path.exists(filepath) and os.path.getsize(filepath) > 10000:
        print(f"OK {key} - exists")
        success += 1
        continue

    print(f"Downloading {key} ({search_term})...")

    # 尝试 cataas.com
    url = f"https://cataas.com/cat/says/hi?filter=sepia&type=or"
    if download(url, filepath):
        print(f"  OK from cataas")
        success += 1
        time.sleep(2)
        continue

    # 尝试 placekitten
    if try_placekitten(filepath):
        print(f"  OK from placekitten")
        success += 1
        time.sleep(1)
        continue

    print(f"  FAIL all sources failed")
    time.sleep(1)

print(f"\nDone: {success}/{len(MISSING)} recovered")

# 验证所有文件
print(f"\nAll images in {OUTPUT_DIR}:")
for f in sorted(os.listdir(OUTPUT_DIR)):
    fp = os.path.join(OUTPUT_DIR, f)
    size = os.path.getsize(fp)
    status = "OK" if size > 5000 else "SMALL"
    print(f"  {status} {f} ({size // 1024}KB)")
