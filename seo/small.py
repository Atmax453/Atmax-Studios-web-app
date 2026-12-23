"""Reads a list of photo addresses, writes copies of the big ones (at most 800 px) to people/small/ with list.json."""
import io, json, os, subprocess, sys, urllib.request
try:
    from PIL import Image, ImageOps
except ImportError:
    subprocess.run([sys.executable, "-m", "pip", "install", "-q", "--user", "--break-system-packages", "Pillow"], check=True)
    import importlib, site
    if site.getusersitepackages() not in sys.path: sys.path.append(site.getusersitepackages())
    importlib.invalidate_caches()
    from PIL import Image, ImageOps
M = {}
for u in json.load(sys.stdin):
    try:
        k = u.rsplit("/", 1)[1]
        im = ImageOps.exif_transpose(Image.open(io.BytesIO(urllib.request.urlopen(u, timeout=40).read())))
        if max(im.size) <= 900: continue
        im = im.convert("RGB"); im.thumbnail((800, 800), Image.LANCZOS)
        n = os.path.splitext(k)[0] + ".jpg"; im.save("people/small/" + n, quality=84); M[k] = n
    except Exception as e: print("skipped", u, e)
json.dump(M, open("people/small/list.json", "w")); print("small photos", len(M))
