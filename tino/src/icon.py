import base64,io,math
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFilter
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']); g=b.new_page(); g.set_default_timeout(120000); g.goto('file:///home/claude/v3/tino/index.html'); g.wait_for_function('window.ready')
    x=Image.open(io.BytesIO(base64.b64decode(g.evaluate("shot('eat',6,[-.2,2.9,9.6,-.28,2.62])").split(',')[1]))).convert('RGBA'); y=Image.open(io.BytesIO(base64.b64decode(g.evaluate("shot('wave',0)").split(',')[1]))).convert('RGBA'); b.close()
N=1024; bg=Image.new('RGB',(N,N)); px=bg.load()
for j in range(N):
    for i in range(N):
        d=min(1,math.hypot(i-N*.5,j-N*.36)/(N*.85)); a,c=(126,224,150),(8,128,82); k=d**1.2; px[i,j]=tuple(round(a[m]+(c[m]-a[m])*k) for m in range(3))
d=ImageDraw.Draw(bg,'RGBA')
for a in range(0,360,30): 
    r=1100; t=math.radians(a+8); w=math.radians(7.5); d.polygon([(512,560),(512+r*math.cos(t-w),560+r*math.sin(t-w)),(512+r*math.cos(t+w),560+r*math.sin(t+w))],fill=(255,255,255,22))
s=1024/720*.93; X=x.resize((int(720*s),int(860*s)),Image.LANCZOS); bb=X.getbbox(); print(bb)
sh=Image.new('RGBA',(N,N)); off=((N-X.width)//2,58-bb[1]); m=Image.new('RGBA',(N,N)); m.paste(X,off,X); a=m.getchannel('A'); sh.paste((0,50,28,130),(0,16),a); bg.paste(sh.filter(ImageFilter.GaussianBlur(22)),(0,0),sh.filter(ImageFilter.GaussianBlur(22))); bg.paste(m,(0,0),m)
bg.save('/tmp/icon.png'); A='/home/claude/italian-academy-v5/'
for f,n in(('icon-512.png',512),('icon-192.png',192),('apple-touch-icon.png',180)): bg.resize((n,n),Image.LANCZOS).save(A+f)
y=y.crop(y.getbbox()); y.resize((round(y.width*520/860),round(y.height*520/860)),Image.LANCZOS).save(A+'tino/still.webp',quality=86,method=6); print(y.size)
