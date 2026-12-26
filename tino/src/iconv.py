import base64,io,math
from playwright.sync_api import sync_playwright
from PIL import Image
N=1024; bg=Image.new('RGB',(N,N)); px=bg.load()
for j in range(N):
    for i in range(N):
        k=min(1,math.hypot(i-N*.5,j-N*.3)/(N*.8)); px[i,j]=tuple(round(a+(c-a)*k) for a,c in zip((150,118,255),(98,62,222)))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']); g=b.new_page(); g.set_default_timeout(120000); g.on('pageerror',lambda x:print('ERR',str(x)[:300])); g.goto('file:///home/claude/v3/tino/iconv.html'); g.wait_for_function('window.ready')
    o=Image.new('RGB',(3*420+40,520),'#e9f1fa')
    for n,k in enumerate('abc'):
        x=Image.open(io.BytesIO(base64.b64decode(g.evaluate('k=>shot(k)',k).split(',')[1]))).convert('RGBA'); y=bg.copy(); y.paste(x,(0,0),x); y.save(f'/tmp/icon-{k}.png'); o.paste(y.resize((400,400),Image.LANCZOS),(20+n*420,20)); o.paste(y.resize((64,64),Image.LANCZOS),(20+n*420,440))
    s=Image.open(io.BytesIO(base64.b64decode(g.evaluate('still()').split(',')[1]))).convert('RGBA'); s=s.crop(s.getbbox()); s.save('/tmp/still.png'); print(s.size); o.save('/tmp/i3.png'); b.close()
