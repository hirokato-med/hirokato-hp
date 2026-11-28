"""
リンク先ページの og:image（紹介画像）を取ってきて public/img/media/ に保存する（手で一度だけ回す道具）。
使い方: python3 scripts/fetch-thumbs.py 入力.json 出力.json
入力: [{"url":..., "image": 任意, ...}]  出力: 同じ配列に "img": "/img/media/xxx.webp" を足したもの
"""
import json, sys, re, hashlib, io, urllib.request, urllib.parse
from PIL import Image

UA = 'Mozilla/5.0 (compatible; site-thumb-fetch/1.0)'
OUT = 'public/img/media/'

def get(url, n=4_000_000):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'ja'})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read(n), r.geturl()

def og_image(url):
    html, final = get(url, 600_000)
    s = html.decode('utf-8', 'ignore')
    for pat in [r'<meta[^>]+property=["\']og:image(?::secure_url)?["\'][^>]+content=["\']([^"\']+)', r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image', r'<meta[^>]+name=["\']twitter:image["\'][^>]+content=["\']([^"\']+)']:
        m = re.search(pat, s, re.I)
        if m:
            return urllib.parse.urljoin(final, m.group(1).replace('&amp;', '&'))
    return None

def save(img_url):
    data, _ = get(img_url)
    im = Image.open(io.BytesIO(data)).convert('RGB')
    if im.width < 200: return None
    if im.width > 960: im = im.resize((960, round(im.height * 960 / im.width)), Image.LANCZOS)
    name = hashlib.sha1(img_url.encode()).hexdigest()[:12] + '.webp'
    im.save(OUT + name, quality=82)
    return '/img/media/' + name, round(im.width / im.height, 3)

def main(src, dst):
    import os; os.makedirs(OUT, exist_ok=True)
    items = json.load(open(src))
    for x in items:
        if x.get('img'): continue
        cands = [c for c in [x.get('image')] if c]
        if x.get('url'):
            try:
                o = og_image(x['url'])
                if o: cands.append(o)
            except Exception as e:
                print('ページ取得失敗', x['url'][:70], type(e).__name__)
        for c in cands:
            try:
                r = save(c)
                if r: x['img'], x['ratio'] = r; break
            except Exception as e:
                print('画像取得失敗', c[:70], type(e).__name__)
        print('○' if x.get('img') else '×', (x.get('title') or '')[:40])
    json.dump(items, open(dst, 'w'), ensure_ascii=False, indent=1)

main(*sys.argv[1:3])
