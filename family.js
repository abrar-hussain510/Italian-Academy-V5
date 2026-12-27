'use strict';

/* My Italian family: eleven 3D characters who talk with the learner. The page itself lives in family/ and opens inside the app. */
(function () {
  window.familyLink = {
    right() { addXP(2); },
    finished(id) { state.family = {...state.family, [id]: 1}; save(); },
    seen: () => ({...state.family}),
    sound: () => state.effects !== false,
    talked: () => ({...state.familyTalks}),
    talkDone(id, score) { state.familyTalks = {...state.familyTalks, [id]: score}; save(); },
    /* The same sounds as in the rest of the app. */
    sfx(name) { if (name === 'no') fxData.answered(false); else fxData.play(name); },
    level: () => state.level || 'A1',
    answers: () => { go('jobs8'); setTimeout(() => $('jobAnswers')?.scrollIntoView({block: 'start'}), 60); },
    /* ---- Speaking in the talks ---- */
    speakMode(on) { if (on !== undefined) { state.talkSpeak = on; save(); } return !!state.talkSpeak; },
    /* iPhone: the keyboard's own microphone is the safe way. Once the app microphone has worked here, it is used at once. */
    keyboard: () => (lpIOS || !(window.SpeechRecognition || window.webkitSpeechRecognition)) && !state.talkMic,
    micWorks() { if (lpIOS && !state.talkMic) { state.talkMic = 1; save(); } },
    listen(options) { lpVoiceListen({lang: 'it-IT', ...options}); },
    stop() { if (lpVoice) { const session = lpVoice; session.text = ''; lpVoiceRelease(session, false); } },
    spoke() { addXP(1); state.talkSaid = (state.talkSaid || 0) + 1; save(); },
    check: (turn, heard) => talkCheck(turn, heard)
  };
  /* Compares what was heard with the sentence, word by word. */
  const NUM = 'zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove venti'.split(' '), TENS = {30: 'trenta', 40: 'quaranta', 50: 'cinquanta', 60: 'sessanta', 70: 'settanta', 80: 'ottanta', 90: 'novanta', 100: 'cento'};
  const number = n => NUM[n] || TENS[n] || (n > 20 && n < 100 ? (() => { const d = Math.floor(n / 10) * 10, u = n % 10, ten = TENS[d] || 'venti'; return (u === 1 || u === 8 ? ten.slice(0, -1) : ten) + NUM[u]; })() : String(n));
  const parts = text => lpTokens(String(text).replace(/(\d+)[:.](\d\d)/g, '$1 e $2').replace(/\b(\d+)\b/g, (m, n) => number(+n))).flatMap(word => /^(.+)'$/.test(word) && !/^(po|di|va|fa|sta|da|mo)'$/.test(word) ? [word.slice(0, -1)] : [word.replace(/'/g, '')]).map(word => word.replace(/é$/, 'è').replace('perchè', 'perché'));
  const plainer = word => word.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function talkCheck(turn, heard) {
    const shown = turn.it.split(/\s+/).filter(word => /[\p{L}\d]/u.test(word)), target = shown.flatMap((word, i) => parts(word).map(part => ({part, i, name: i > 0 && /^\p{Lu}/u.test(word)})));
    /* dov’è = dove è, d’acqua = di acqua */
    const cut = new Set(turn.k === 'gap' ? [] : (turn.it.toLowerCase().match(/[\p{L}]+(?=[’'])/gu) || []));
    let best = null;
    for (const text of heard) {
      const said = parts(text.replace(/€/g, ' euro ')).map((word, i, all) => word === 'trenta' && all[i - 1] === 'e' && target.some(t => /^mezz[ao]$/.test(t.part)) ? target.find(t => /^mezz[ao]$/.test(t.part)).part : word), n = target.length, m = said.length, same = (a, b) => a === b || (a.length > 3 || a === 'sì') && plainer(a) === plainer(b) || cut.has(a) && b.length === a.length + 1 && b.startsWith(a), T = Array.from({length: n + 1}, () => new Array(m + 1).fill(0));
      for (let i = n - 1; i >= 0; i--) for (let k = m - 1; k >= 0; k--) T[i][k] = same(target[i].part, said[k]) ? 1 + T[i + 1][k + 1] : Math.max(T[i + 1][k], T[i][k + 1]);
      const hit = new Array(n).fill(false); for (let i = 0, k = 0; i < n && k < m;) if (same(target[i].part, said[k])) { hit[i] = true; i++; k++; } else if (T[i + 1][k] >= T[i][k + 1]) i++; else k++;
      const right = hit.filter(Boolean).length; let spare = m - right; /* A name may be heard as another word, but something must be said. */ const need = target.filter((word, i) => hit[i] || !word.name || --spare < 0).length, extra = Math.max(0, m - right - target.filter((word, i) => word.name && !hit[i]).length), score = right / Math.max(1, need) - extra * .5 / Math.max(3, need);
      if (!best || score > best.score) best = {score, hit, right, need, extra};
    }
    const words = shown.map((word, i) => [word, target.every((t, k) => t.i !== i || best.hit[k])]), missing = best.need - best.right;
    /* In "choose the word" questions that word must be heard. One small word may be lost in a long sentence, because phones often drop one. */
    const small = target.every((t, k) => best.hit[k] || t.name || t.part.length < 4), key = turn.k !== 'gap' || parts(turn.opt[0]).every(word => target.some((t, k) => t.part === word && best.hit[k]));
    const other = turn.k === 'pick' ? turn.no.find(no => heard.some(text => parts(no).join(' ') === parts(text).join(' '))) : '';
    let ok = !other && (heard.some(text => nativeTalkData.matches(turn.it, text)) || key && best.extra < 3 && (!missing || missing === 1 && best.need >= 6 && small && turn.k !== 'gap'));
    return {ok, words: ok && !missing ? words.map(([word]) => [word, true]) : words, other: other || ''};
  }
  window.talkCheck = talkCheck;
  let wanted = '';
  familyLink.open = () => { const id = wanted; wanted = ''; return id; };
  window.familyOpen = id => { wanted = id; if (current === 'family7') render(); else go('family7'); window.scrollTo(0, 0); };
  window.familyFit = () => {
    const frame = document.querySelector('.fam-frame'); if (!frame) return;
    const bar = [...document.querySelectorAll('nav, .bottom-nav, .j-nav')].map(item => item.getBoundingClientRect()).find(box => box.left >= 0 && box.width > innerWidth * .6 && box.height && box.bottom > innerHeight - 40 && box.top > innerHeight * .6);
    frame.style.height = Math.max(480, Math.round((bar ? bar.top : innerHeight) - Math.max(0, frame.getBoundingClientRect().top + scrollY) - 8)) + 'px';
  };
  addEventListener('resize', familyFit);
  /* Save the recorded voices for offline use, quietly, after the app has opened. */
  if ('serviceWorker' in navigator) navigator.serviceWorker.ready.then(reg => setTimeout(() => reg.active?.postMessage('voices'), 4000)).catch(() => {});
  VIEWS.family7 = () => { setTimeout(familyFit, 0); return '<iframe class="fam-frame" src="./family/index.html" title="My Italian family" allow="autoplay" onload="familyFit()"></iframe>'; };
  const practise = VIEWS.practise7;
  VIEWS.practise7 = () => {
    const html = practise(), at = html.indexOf('<h2 class="j-h">Native Italian</h2>'), done = Object.keys(state.family || {}).length;
    const talks = Object.keys(state.familyTalks || {}).filter(id => !id.includes('-job')).length;
    const card = `<button class="fam-card" onclick="go('family7')"><img src="./family/face-family.jpg" alt="" width="900" height="860" loading="lazy"><span><b>My Italian family</b><small>${talks ? `${talks} of 44 long talks done` : done ? `You talked with ${done} of 11` : 'Long talks from A1 to C2'}</small></span></button>`;
    return at < 0 ? html + card : html.slice(0, at) + card + html.slice(at);
  };
})();
