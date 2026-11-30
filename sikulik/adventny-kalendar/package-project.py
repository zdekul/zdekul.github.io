from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root=Path(__file__).parent
names=['index.html','Vianocna-posta.html','styles.css','watercolor.css','activities.css','stories.js','art.js','activities-data.js','tracks.js','activities.js','app.js','README.md','ART-PROMPTS.md','UPGRADE-PROMPTS.md','build-single.cjs','verify.cjs','verify-upgrade.cjs','preview.cjs']
with ZipFile(root.parent/'adventny-kalendar-akvarel.zip','w',ZIP_DEFLATED,compresslevel=6) as z:
    for name in names:z.write(root/name,root.name+'/'+name)
    for directory in ['assets','printables']:
        for f in (root/directory).iterdir():
            if f.is_file():z.write(f,root.name+'/'+str(f.relative_to(root)))
print('Balík pripravený:',root.parent/'adventny-kalendar-akvarel.zip')
