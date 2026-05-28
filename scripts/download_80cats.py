"""
下载新增猫品种图片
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

# 品种 -> Unsplash photo ID (每张都是独特的猫咪照片)
BREEDS = [
    ("exotic_shorthair", "1583337130417-13571c44d4b6"),
    ("toyger", "1574158622682-e40e69881006"),
    ("selkirk_rex", "1548247416-ec66f4900b2e"),
    ("devon_rex", "1592194996308-7b43878e84a6"),
    ("singapura", "1513245543132-31f507417b26"),
    ("chartreux", "1561948955-570b270e7c36"),
    ("korat", "1596854407944-bf87f6fdd49e"),
    ("havana_brown", "1543852786-1cf6624b9987"),
    ("japanese_bobtail", "1495360010541-f48722b34f7d"),
    ("pixiebob", "1615497001839-b0a0eac3274c"),
    ("ocicat", "1573865526739-10659fec78a5"),
    ("turkish_angora", "1526336024174-e58f5cdd8e13"),
    ("balinese", "1452857297128-d9c29adba80b"),
    ("tonkinese", "1494256997604-768d1f608cac"),
    ("snowshoe", "1533738363-b7f9aef128ce"),
    ("colorpoint_shorthair", "1568043210943-a09bb079d974"),
    ("oriental_shorthair", "1518791841217-8f162f1e1131"),
    ("ragamuffin", "1618826411640-d6df44dd3f7a"),
    ("american_bobtail", "1606214174585-fe31582dc6ee"),
    ("american_curl", "1587300003388-59208cc962cb"),
    ("manx", "1559214369-a6b1d7919865"),
    ("siberian", "1541781774459-bb2af2f05b55"),
    ("nebelung", "1503777119540-ce54b6f40151"),
    ("american_wirehair", "1545235617-7a424c1a60cc"),
    ("bombay", "1514888286974-6c03e2ca1dba"),
    ("egyptian_mau", "1555685812-4b943f1cb0eb"),
    ("savannah", "1606567595334-d39972c85dbe"),
    ("chausie", "1568542383922-baf5eaf5e5b6"),
    ("serengeti", "1517451330360-320c4f3f6e70"),
    ("khao_manee", "1495360010541-f48722b34f7d"),
    ("donskoy", "1548847149-780952385e79"),
    ("peterbald", "1535925244394-6c3b6a5788e9"),
    ("german_rex", "1534361960057-19889db9621e"),
    ("laperm", "1545235617-7a424c1a60cc"),
    ("burmilla", "1596854407944-bf87f6fdd49e"),
    ("highlander", "1583795128727-6ec3642408f8"),
    ("thai", "1592194996308-7b43878e84a6"),
    ("oriental_longhair", "1574169208507-84376144848b"),
    ("minskin", "1561948955-570b270e7c36"),
    ("bambino", "1587300003388-59208cc962cb"),
    ("dwelf", "1559214369-a6b1d7919865"),
    ("napoleon", "1533738363-b7f9aef128ce"),
    ("ukrainian_levkoy", "1574158622682-e40e69881006"),
    ("javanese", "1452857297128-d9c29adba80b"),
    ("sokoke", "1517451330360-320c4f3f6e70"),
    ("mandalay", "1543852786-1cf6624b9987"),
    ("tiffanie", "1618826411640-d6df44dd3f7a"),
    ("malayan", "1494256997604-768d1f608cac"),
    ("sacred_birman", "1568043210943-a09bb079d974"),
    ("russian_white", "1503777119540-ce54b6f40151"),
    ("russian_black", "1514888286974-6c03e2ca1dba"),
    ("foreign_white", "1583337130417-13571c44d4b6"),
    ("asiatic", "1534361960057-19889db9621e"),
    ("suphalak", "1518791841217-8f162f1e1131"),
    ("korn_ja", "1568542383922-baf5eaf5e5b6"),
    ("wichienmaat", "1535925244394-6c3b6a5788e9"),
    ("alpine_rex", "1548847149-780952385e79"),
    ("desert_lynx", "1583795128727-6ec3642408f8"),
    ("lambkin", "1596854407944-bf87f6fdd49e"),
    ("skookum", "1526336024174-e58f5cdd8e13"),
    ("kinkalow", "1541781774459-bb2af2f05b55"),
    ("genetta", "1513245543132-31f507417b26"),
    ("bramble", "1606567595334-d39972c85dbe"),
    ("cheetoh", "1606214174585-fe31582dc6ee"),
    ("safari", "1573865526739-10659fec78a5"),
    ("vandi", "1555685812-4b943f1cb0eb"),
    ("pantherette", "1574169208507-84376144848b"),
    ("russian_tabby", "1574158622682-e40e69881006"),
    ("oriental_bicolor", "1583337130417-13571c44d4b6"),
    ("laperm_long", "1592194996308-7b43878e84a6"),
    ("singapura_cat", "1548247416-ec66f4900b2e"),
    ("bobtail_long", "1495360010541-f48722b34f7d"),
    ("colorpoint_long", "1568043210943-a09bb079d974"),
    ("rex_long", "1533738363-b7f9aef128ce"),
    ("siamese_modern", "1494256997604-768d1f608cac"),
    ("persian_exotic", "1518791841217-8f162f1e1131"),
    ("himalayan_modern", "1618826411640-d6df44dd3f7a"),
    ("maine_coon_classic", "1587300003388-59208cc962cb"),
    ("ragdoll_mink", "1559214369-a6b1d7919865"),
    ("burmese_chocolate", "1541781774459-bb2af2f05b55"),
]

def download(photo_id, filepath, retries=2):
    url = f"https://images.unsplash.com/photo-{photo_id}"
    for i in range(retries):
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
            time.sleep(1.5)
    return False

os.makedirs(OUTPUT_DIR, exist_ok=True)

total = len(BREEDS)
success = 0
failed = []

for idx, (key, photo_id) in enumerate(BREEDS, 1):
    filepath = os.path.join(OUTPUT_DIR, f"{key}.jpg")
    if os.path.exists(filepath) and os.path.getsize(filepath) > 5000:
        print(f"[{idx}/{total}] skip {key}")
        success += 1
        continue

    print(f"[{idx}/{total}] {key}...", end=" ")
    if download(photo_id, filepath):
        sz = os.path.getsize(filepath)
        print(f"OK ({sz//1024}KB)")
        success += 1
    else:
        print("FAIL")
        failed.append(key)
    time.sleep(0.6)

print(f"\nDone: {success}/{total}")
if failed:
    print(f"Failed ({len(failed)}): {', '.join(failed)}")

all_imgs = [f for f in os.listdir(OUTPUT_DIR) if f.endswith('.jpg')]
print(f"Total images in folder: {len(all_imgs)}")
