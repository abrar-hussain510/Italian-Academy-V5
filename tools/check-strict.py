"""Run the strict sentence checker over the app's own correct sentences (should be accepted) and its listed mistakes.
Needs Playwright and a local server: python3 -m http.server 8124"""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto('http://localhost:8124/index.html'); g.wait_for_timeout(600)
    r = g.evaluate("""()=>{const good=new Set(),bad=[];
      lessonWorkshops.forEach(l=>{(l.words||[]).forEach(w=>good.add(w[4]));(l.dialogue||[]).forEach(d=>good.add(d[1]));(l.patterns||[]).forEach(d=>good.add(d[0]));(l.registers||[]).forEach(d=>good.add(d[1]));
        good.add(l.reading[0]);good.add(l.listening[0]);good.add(l.writing[1]);corrections(l).forEach(c=>{good.add(c[1]);bad.push([c[0],c[1]])})});
      everyday6.forEach(r=>good.add(r[3]));TRANSLATION_BANK.forEach(t=>{const v=t.it||t[1];[].concat(v).forEach(x=>typeof x==='string'&&good.add(x))});HR.forEach(h=>good.add(h.a));NATIVE.forEach(n=>n.phrases.forEach(p=>good.add(p[0])));
      const list=[...good].filter(Boolean),flagged=list.map(s=>[s,strictIssues(s)]).filter(x=>x[1].length);
      const t=performance.now();analyze('Domani vado a Milano con il treno');
      return {n:list.length,flagged:flagged.map(([s,i])=>i.map(x=>x.type+': '+x.wrong+' > '+x.right+'   ['+s.slice(Math.max(0,x.start-30),x.end+25)+']')).flat(),caught:bad.filter(([w])=>analyze(w).issues.length).length,bad:bad.length,ms:performance.now()-t}}""")
    print(len(r['flagged']), 'flags in', r['n'], 'correct sentences; caught', r['caught'], 'of', r['bad'], 'listed mistakes;', round(r['ms']), 'ms')
    for x in r['flagged'][:70]: print(' ', x)
