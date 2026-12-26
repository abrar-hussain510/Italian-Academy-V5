# renders every clip into one WebP sheet per clip (transparent), plus the app icon and a still
import base64,io,json,os
from playwright.sync_api import sync_playwright
from PIL import Image
OUT='/home/claude/italian-academy-v5/tino/'; os.makedirs(OUT,exist_ok=True); W,H=330,394
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']); g=b.new_page(); g.set_default_timeout(120000); g.on('pageerror',lambda x:print('ERR',str(x)[:500])); g.goto('file:///home/claude/v3/tino/index.html'); g.wait_for_function('window.ready'); I=g.evaluate('info()')
    im=lambda n,i,v=None: Image.open(io.BytesIO(base64.b64decode(g.evaluate('([n,i,v])=>shot(n,i,v)',[n,i,v]).split(',')[1]))).convert('RGBA')
    m={}; HI=520; k=HI/860
    for n,(l,f,loop) in I['clips'].items():
        N=int(l*f+.5); fr=[im(n,i) for i in range(N)]; bb=[x.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox() for x in fr]
        x0,y0,x1,y1=max(0,min(b[0] for b in bb)-4),max(0,min(b[1] for b in bb)-4),min(720,max(b[2] for b in bb)+4),min(860,max(b[3] for b in bb)+4); w,h=round((x1-x0)*k),round((y1-y0)*k); C=max(4,min(N,2600//w)); o=Image.new('RGBA',(w*C,h*((N+C-1)//C)))
        for i,x in enumerate(fr): o.paste(x.crop((x0,y0,x1,y1)).resize((w,h),Image.LANCZOS),(w*(i%C),h*(i//C)))
        o.save(OUT+n+'.webp',quality=80,method=6,alpha_quality=88); m[n]=[N,f,loop,C,w,h,round(x0/720,4),round(y0/860,4),round((x1-x0)/720,4),round((y1-y0)/860,4)]; print(n,N,o.size,os.path.getsize(OUT+n+'.webp')//1024,'KB',(x0,y0,x1,y1),flush=True)
    json.dump(m,open(OUT+'clips.json','w'))
    im('wave',14,[.15,3.05,7.4,0,2.95]).save('/tmp/tino-face.png'); im('eat',7,[.05,3.2,8.0,-.13,2.98]).save('/tmp/tino-eat.png'); im('idle',5).save('/tmp/tino-still.png'); b.close()
print(sum(os.path.getsize(OUT+f) for f in os.listdir(OUT))//1024,'KB all')
