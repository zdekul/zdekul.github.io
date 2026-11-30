from pathlib import Path
from PIL import Image, ImageOps
from zipfile import ZipFile, ZIP_DEFLATED
import csv

root = Path(__file__).resolve().parent
out = root / 'obrazky-jpg'
rows = []
for folder in ['assets', 'printables']:
    target = out / folder
    target.mkdir(parents=True, exist_ok=True)
    for source in sorted((root / folder).glob('*.png')):
        printable = folder == 'printables' or source.stem in ['letter-color','letter-bw','voucher-color','voucher-bw','lantern-bw']
        limit = 1800 if printable else 1200 if source.stem.startswith('scene-') else 800
        with Image.open(source) as original:
            im = ImageOps.exif_transpose(original).convert('RGBA')
            im.thumbnail((limit, limit), Image.Resampling.LANCZOS)
            white = Image.new('RGBA', im.size, 'white')
            white.alpha_composite(im)
            destination = target / (source.stem + '.jpg')
            white.convert('RGB').save(destination, 'JPEG', quality=87 if printable else 83, optimize=True, progressive=True)
        with Image.open(destination) as check:
            check.verify()
        rows.append([str(destination.relative_to(out)), im.width, im.height, source.stat().st_size, destination.stat().st_size])
with (out / 'prehlad.csv').open('w', encoding='utf-8-sig', newline='') as f:
    writer = csv.writer(f, delimiter=';')
    writer.writerow(['Subor','Sirka_px','Vyska_px','Povodne_bajty','JPG_bajty'])
    writer.writerows(rows)
(out / 'PRECITAJ-MA.txt').write_text('Menšie JPG obrázky adventného kalendára\n\nassets: zvieratká a ozdoby do 800 px, scény do 1200 px.\nprintables: hotové tlačové predlohy do 1800 px.\nPomer strán je zachovaný. JPG nepodporuje priehľadnosť, preto majú obrázky biele pozadie.\nPôvodné súbory a kalendár zostali zachované. Na kvalitnú tlač môžete naďalej použiť pôvodné PDF.\n', encoding='utf-8')
archive = root.parent / 'adventny-kalendar-obrazky-jpg.zip'
with ZipFile(archive, 'w', ZIP_DEFLATED) as z:
    for file in sorted(out.rglob('*')):
        if file.is_file(): z.write(file, str(file.relative_to(out)))
before = sum(r[3] for r in rows); after = sum(r[4] for r in rows)
print(f'{len(rows)} JPG; original PNG {before/1024/1024:.2f} MB; JPG {after/1024/1024:.2f} MB; reduction {100*(1-after/before):.1f}%; largest JPG {max(r[4] for r in rows)/1024:.0f} KB; ZIP {archive.stat().st_size/1024/1024:.2f} MB')
