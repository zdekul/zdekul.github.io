"""Copy generated artwork into the project and encode browser-friendly WebP files.
No composition or illustration changes; alpha transparency stays intact.
"""
from pathlib import Path
import json, shutil
from PIL import Image

root = Path(__file__).resolve().parent
items = json.loads((root / 'asset-mapping.json').read_text(encoding='utf-8-sig'))
assets = root / 'assets'
assets.mkdir(exist_ok=True)
for item in items:
    source = Path(item['path'])
    target = assets / (item['name'] + '.png')
    if source.resolve() != target.resolve():
        shutil.copy2(source, target)
    with Image.open(target) as im:
        mode = 'RGBA' if 'A' in im.getbands() else 'RGB'
        im = im.convert(mode)
        im.save(assets / (item['name'] + '.webp'), format='WEBP', quality=88, method=6)
        print(item['name'], im.size, mode)
