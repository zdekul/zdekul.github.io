from pathlib import Path
import json, shutil
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import pypdfium2 as pdfium

root=Path(__file__).parent
assets=root/'assets'; out=root/'printables'; out.mkdir(exist_ok=True)
mapping=json.loads((root/'upgrade-assets.json').read_text(encoding='utf8'))
for name,source in mapping.items():
    dest=assets/(name+'.png');shutil.copy2(source,dest)
    image=Image.open(dest)
    print(name,image.size,image.mode,flush=True)
    if name not in ['letter-color','letter-bw','voucher-color','voucher-bw','lantern-bw']:
        image.thumbnail((1000,1000))
        image.save(assets/(name+'.webp'),'WEBP',quality=90,method=4)

pdfmetrics.registerFont(TTFont('Letter',r'C:/Windows/Fonts/georgia.ttf'))
pdfmetrics.registerFont(TTFont('LetterBold',r'C:/Windows/Fonts/georgiab.ttf'))
W,H=A4
def image_fit(c,p,x,y,w,h):
    c.drawImage(str(p),x,y,width=w,height=h,preserveAspectRatio=True,anchor='c',mask='auto')
def finish(c,name):
    c.showPage();c.save()
    doc=pdfium.PdfDocument(str(out/(name+'.pdf'))); page=doc[0]
    page.render(scale=200/72).to_pil().save(out/(name+'.png'))
    print('Created',name,flush=True)
for kind,stem in [('color','list-farebny'),('bw','list-ciernobiely')]:
    c=canvas.Canvas(str(out/(stem+'.pdf')),pagesize=A4);c.setTitle('Vianočný list – '+kind)
    image_fit(c,assets/('letter-'+kind+'.png'),8*mm,8*mm,W-16*mm,H-16*mm)
    finish(c,stem)
for kind,stem in [('color','poukazky-farebne'),('bw','poukazky-ciernobiele')]:
    c=canvas.Canvas(str(out/(stem+'.pdf')),pagesize=A4);c.setTitle('Šesť vianočných poukážok')
    # Two columns, three rows; each frame keeps its original illustration proportions.
    cw,ch=91*mm,70*mm;gapx=8*mm;gapy=14*mm
    left=(W-2*cw-gapx)/2;bottom=(H-3*ch-2*gapy)/2
    for row in range(3):
        for col in range(2):
            x=left+col*(cw+gapx);y=bottom+(2-row)*(ch+gapy)
            image_fit(c,assets/('voucher-'+kind+'.png'),x,y,cw,ch)
            c.setFillColorRGB(.23,.37,.30) if kind=='color' else c.setFillColorRGB(0,0,0)
            c.setFont('LetterBold',17);c.drawCentredString(x+cw/2,y+ch*.65,'Poukážka')
            c.setStrokeColorRGB(.52,.52,.48);c.setLineWidth(.45)
            for fraction in [.52,.40,.28]:c.line(x+cw*.22,y+ch*fraction,x+cw*.78,y+ch*fraction)
    finish(c,stem)
c=canvas.Canvas(str(out/'lampas-ciernobiely.pdf'),pagesize=A4);c.setTitle('Lampáš vďaky')
image_fit(c,assets/'lantern-bw.png',8*mm,8*mm,W-16*mm,H-16*mm)
finish(c,'lampas-ciernobiely')
# Contact sheet for visual quality control only; original artwork remains unchanged.
names=['letter-color','letter-bw','voucher-color','voucher-bw','lantern-bw','lantern-color','boot','bell-music']
sheet=Image.new('RGB',(1200,800),'#eeeeee')
for i,n in enumerate(names):
    im=Image.open(assets/(n+'.png')).convert('RGBA');im.thumbnail((290,390));sheet.paste(im,(i%4*300+(300-im.width)//2,i//4*400),im)
sheet.save(root/'upgrade-contact.png')
