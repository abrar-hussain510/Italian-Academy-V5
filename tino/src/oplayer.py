# the 3D part of the opening as film sheets: 24 pictures a second
import base64,io,json,os
from playwright.sync_api import sync_playwright
from PIL import Image
O='/home/claude/italian-academy-v5/tino/'; FPS=24; N=int(3.75*FPS)+1; K=440/480; W,H=480,720; dec=lambda u: Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']); g=b.new_page(); g.set_default_timeout(300000); g.on('pageerror',lambda x:print('ERR',str(x)[:300])); g.goto('file:///home/claude/v3/tino/opening.html'); g.wait_for_function('window.ready'); g.evaluate('wide()')
    a=[];c=[]
    for k in range(N):
        r=g.evaluate('t=>layer(t)',k/FPS); a.append(dec(r[0])); c.append(dec(r[1]) if len(r)>1 else None)
    b.close()
items=[]; meta=[]
def crop(x):
    q=x.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
    if not q: return None
    return q
for k in range(N):
    m=[]
    for x in (a[k],c[k]):
        q=crop(x) if x else None
        if not q: m.append(0); continue
        im=x.crop(q); im=im.resize((max(1,round(im.width*K)),max(1,round(im.height*K))),Image.LANCZOS); items.append(im); m.append([len(items)-1,q[0]-120,q[1]-200,q[2]-q[0],q[3]-q[1]])
    meta.append(m)
# shelf packing into sheets of 2048 x 2048
S=2048; sheets=[]; pos={}; order=sorted(range(len(items)),key=lambda i:i)
cur=Image.new('RGBA',(S,S)); x=y=row=0
for i in order:
    im=items[i]
    if x+im.width>S: x=0; y+=row+1; row=0
    if y+im.height>S: sheets.append(cur); cur=Image.new('RGBA',(S,S)); x=y=row=0
    cur.paste(im,(x,y)); pos[i]=(len(sheets),x,y,im.width,im.height); x+=im.width+1; row=max(row,im.height)
sheets.append(cur)
for i,s in enumerate(sheets): s=s.crop((0,0,S,max(p[2]+p[4] for p in pos.values() if p[0]==i))); s.save(O+f'open{i}.webp',quality=80,method=6,alpha_quality=88); print(s.size,os.path.getsize(O+f'open{i}.webp')//1024,'KB')
out=[[0 if not q else list(pos[q[0]])+q[1:] for q in m] for m in meta]
json.dump({'fps':FPS,'n':N,'sheets':len(sheets),'f':out},open('/tmp/open.json','w'),separators=(',',':')); print(N,os.path.getsize('/tmp/open.json'))
