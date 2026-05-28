"""
从 The Cat API 下载各品种猫咪图片
"""
import urllib.request
import urllib.error
import json
import os
import time
import ssl
import sys

# Windows控制台编码修复
if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8')

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
OUTPUT_DIR = os.path.join(PROJECT_DIR, "images", "cats")

BREED_MAP = {
    "british_shorthair": ["bsho", "British Shorthair"],
    "american_shorthair": ["asho", "American Shorthair"],
    "ragdoll": ["ragd", "Ragdoll"],
    "siamese": ["siam", "Siamese"],
    "persian": ["pers", "Persian"],
    "maine_coon": ["mcoo", "Maine Coon"],
    "scottish_fold": ["sfol", "Scottish Fold"],
    "bengal": ["benl", "Bengal"],
    "russian_blue": ["rblu", "Russian Blue"],
    "sphynx": ["sphx", "Sphynx"],
    "abyssinian": ["abys", "Abyssinian"],
    "birman": ["birm", "Birman"],
    "turkish_van": ["tvan", "Turkish Van"],
    "norwegian_forest": ["nwfl", "Norwegian Forest Cat"],
    "himalayan": ["hima", "Himalayan"],
    "cornish_rex": ["crx", "Cornish Rex"],
    "munchkin": ["munc", "Munchkin"],
    "dragon_li": ["drli", "Dragon Li"],
    "burmese": ["bure", "Burmese"],
    "cymric": ["cymr", "Cymric"],
}

def download_with_retry(url, filepath, retries=3):
    for i in range(retries):
        try:
            req = urllib.request.Request(url, headers={
                "User-Agent": "Mozilla/5.0",
                "x-api-key": "live_demo"
            })
            with urllib.request.urlopen(req, context=ctx, timeout=30) as resp:
                data = resp.read()
                with open(filepath, "wb") as f:
                    f.write(data)
                return True
        except Exception as e:
            print(f"  retry {i+1}/{retries}: {e}")
            time.sleep(2)
    return False

def get_breed_image_url(breed_id):
    url = f"https://api.thecatapi.com/v1/images/search?breed_ids={breed_id}&limit=1&size=med"
    try:
        req = urllib.request.Request(url, headers={
            "User-Agent": "Mozilla/5.0",
            "x-api-key": "live_demo"
        })
        with urllib.request.urlopen(req, context=ctx, timeout=15) as resp:
            data = json.loads(resp.read().decode())
            if data and len(data) > 0:
                return data[0].get("url")
    except Exception as e:
        print(f"  API error: {e}")
    return None

def download_cat_images():
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    total = len(BREED_MAP)
    success = 0
    fail_list = []

    for idx, (key, (breed_id, breed_name)) in enumerate(BREED_MAP.items(), 1):
        filepath = os.path.join(OUTPUT_DIR, f"{key}.jpg")

        if os.path.exists(filepath) and os.path.getsize(filepath) > 10000:
            print(f"[{idx}/{total}] OK {breed_name} - exists, skip")
            success += 1
            continue

        print(f"[{idx}/{total}] Downloading {breed_name} (breed_id: {breed_id})...")

        img_url = get_breed_image_url(breed_id)

        if not img_url:
            img_url = f"https://cdn2.thecatapi.com/images/{breed_id}.jpg"

        if img_url:
            if download_with_retry(img_url, filepath):
                size = os.path.getsize(filepath)
                if size > 5000:
                    print(f"  OK downloaded ({size // 1024}KB)")
                    success += 1
                else:
                    print(f"  FAIL file too small ({size}B)")
                    os.remove(filepath)
                    fail_list.append(breed_name)
            else:
                print(f"  FAIL download error")
                fail_list.append(breed_name)
        else:
            print(f"  FAIL no image URL found")
            fail_list.append(breed_name)

        time.sleep(1.5)

    print(f"\n{'='*50}")
    print(f"Done: {success}/{total} success")
    if fail_list:
        print(f"Failed: {', '.join(fail_list)}")
    print(f"Output: {OUTPUT_DIR}")

if __name__ == "__main__":
    download_cat_images()
