"""Morph-it! 0.48 (Baroni & Zanchetta, CC BY-SA 2.0 / LGPL) -> small word file for the app. One line per ending pattern."""
import re,os,collections
from wordfreq import zipf_frequency as z
T={'ind+pres':'p','ind+impf':'i','ind+past':'r','ind+fut':'f','cond+pres':'c','sub+pres':'s','sub+impf':'j','impr+pres':'m'}
L=collections.defaultdict(set); other=collections.defaultdict(set)
for line in open('morph-it_048_utf8.txt',encoding='utf8'):
    q=line.rstrip('\n').split('\t')
    if len(q)!=3: continue
    f,l,t=q
    if not re.fullmatch(r"[a-zàèéìíòóùúA-Z'’]+",f): continue
    if t.startswith(('VER','AUX','MOD','CAU','ASP')):
        t=t.split(':',1)[1]
        m=re.fullmatch(r'(\w+\+\w+)\+([123])\+([sp])',t)
        if m and m[1] in T: c=T[m[1]]+str(int(m[2])+(3 if m[3]=='p' else 0))
        elif t=='inf+pres': c='n'
        elif t=='ger+pres': c='g'
        elif (m:=re.fullmatch(r'part\+past\+([sp])\+([mf])',t)): c='P'+m[2]+m[1]
        else: continue
        L[l,'V'].add((c,f))
    elif (m:=re.fullmatch(r'NOUN-([MF]):([sp])',t)): L[l,'N'+m[1].lower()].add((m[2],f))
    elif (m:=re.fullmatch(r'ADJ:pos\+([mf])\+([sp])',t)): L[l,'A'].add((m[1]+m[2],f))
    elif t.startswith('ADJ:sup') or t.startswith('ABL') or t in('SENT','SYM'): pass
    elif t=='NPR': other['Y'].add(f)
    elif t=='ADV': other['B'].add(f)
    else: other['X'].add(f.lower())
for i,f in (('Pms','visto'),('Pfs','vista'),('Pmp','visti'),('Pfp','viste')): L['vedere','V'].add((i,f))
for a in 'madre padre figlio fratello sorella nemico uomo donna ragazzo sera lunedì'.split(): L.pop((a,'A'),None)
for a in 'vistare sonare sonnare casare amicare serare marcare'.split(): L.pop((a,'V'),None)
forms=collections.Counter(f for fs in L.values() for f in {x[1] for x in fs})
pat=collections.defaultdict(list); n=0
for (l,p),fs in L.items():
    zz=[z(f,'it') for _,f in fs]; best=max(zz); base=z(l,'it')
    if l[:1].isupper(): continue
    own=max([z(f,'it') for _,f in fs if forms[f]==1] or [0])
    if p=='V' and not (base>=1.6 or own>=2.4): continue
    if p!='V' and not (base>=1.3 or own>=1.6): continue
    fs=sorted(fs,key=lambda x:(x[0],0 if x[0]!='n' or x[1].endswith('e') else 1,-z(x[1],'it'),-len(x[1]))); stem=os.path.commonprefix([f for _,f in fs])
    pat[p+' '+' '.join(c+(f[len(stem):] or '_') for c,f in fs)].append((stem or '_')+str(min(9,max(0,round(max(base,own)*1.3)))) ); n+=1
out=[k+'|'+' '.join(sorted(v)) for k,v in sorted(pat.items(),key=lambda x:-len(x[1]))]
keep=lambda s,th:[w for w in sorted(s) if z(w,'it')>=th]
out+=['B|'+' '.join(keep(other['B'],1.5)),'X|'+' '.join(keep(other['X'],1.0)),'Y|'+' '.join(keep(other['Y'],2.5))]

# common foreign words and names that Morph-it does not have; a word that looks like a slip of a much more common word is left out
from wordfreq import top_n_list
have={f for fs in L.values() for _,f in fs}|{x.lower() for v in other.values() for x in v}
def slip(w):
    import string
    zz=z(w,'it'); A='abcdefghilmnopqrstuvzàèéìòù'
    c={w[:i]+w[i+1:] for i in range(len(w))}|{w[:i]+a+w[i+1:] for i in range(len(w)) for a in A}|{w[:i]+a+w[i:] for i in range(len(w)+1) for a in A}|{w[:i]+w[i+1]+w[i]+w[i+2:] for i in range(len(w)-1)}
    return any(k in have and z(k,'it')>zz+1.0 for k in c if k!=w)
new=[w for w in top_n_list('it',60000) if re.fullmatch(r'[a-zàèéìòù]{3,}',w) and w not in have and not slip(w) and not re.search(r'issim[aeio]$',w) and not ((m:=re.match(r'(.+?)(?:glielo|gliela|me|te|ce|se)?(?:lo|la|li|le|mi|ti|si|ci|vi|ne|gli)$',w)) and any(x in have for x in (m[1],m[1]+'e',m[1]+'re')))]
print('foreign and names',len(new),new[:60])
out+=['Z|'+' '.join(sorted(new))]
s='\n'.join(out); open('coach-words.txt','w').write(s)
import gzip; print(n,len(pat),len(s),len(gzip.compress(s.encode())))
