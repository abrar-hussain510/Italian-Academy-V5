'use strict';

/* Paints the words that words.js finds, on every page and in the family talks. A tap opens the explanation over the page,
   so "Back" returns to the same place. Verb pages come from conj(); the other pages from helpersData, prepositionData and pronounData. */
(function () {
  const isOn = () => state.words !== false, LIGHT = 'button, a, label, summary';
  const SKIP = 'script, style, input, textarea, select, svg, .audio, .w, #wordSheet, .built, .bank, .j-forms, .j-key, .j-verb, .j-chips, .j-tenses, [data-plain], [contenteditable="true"]';
  /* Italian text that is not marked as Italian: it has a clearly Italian word and no English one. */
  const IT = /(^|[^a-zà-ù])(che|della|dello|dei|degli|delle|del|di|il|gli|sono|alla|al|nel|nella|per|è|ho|hai|un|una|uno|non|mi|vado|sto|con|sul|sulla)(?![a-zà-ù])/i, EN = /\b(the|with|of|is|are|my|your|to|and|you|for|at|on|have|this|that|it|not|she|he|we|they|or|as|by|an?|use|say|what|how|from|after|before|has|was|verb|past|form|example|each|every|words?|english|page|practise|learn|tap|I)\b/;
  const sleep = new WeakSet();
  function textNodes(root) { const list = [], walk = root.ownerDocument.createTreeWalker(root, 4); let n; while (n = walk.nextNode()) if (n.data.trim() && !n.parentElement.closest(SKIP)) list.push(n); return list; }
  function wrap(nodes) {
    const text = nodes.map(n => n.data).join('\u0001'), flat = text.replace(/\u0001/g, (m, i) => /[\s’']/.test(text[i - 1] || ' ') || /[\s.,!?;:]/.test(text[i + 1] || ' ') ? ' ' : ' ');
    if ((flat.match(/[A-Za-zÀ-ÿ]+/g) || []).length < 2) return;
    const found = wordKit.tag(flat); if (!found.length) return; const doc = nodes[0].ownerDocument; let at = 0; const box = nodes[0].parentElement;
    const color = doc.defaultView.getComputedStyle(box).color.match(/[\d.]+/g) || [0, 0, 0], light = color[0] * .3 + color[1] * .59 + color[2] * .11 > 150;
    const sentence = flat.replace(/\s+/g, ' ').trim();
    for (const node of nodes) {
      const from = at, to = at + node.data.length; at = to + 1; const mine = found.filter(o => o.s >= from && o.e <= to); if (!mine.length) continue;
      const near = node.parentElement.closest(LIGHT), tap = !near || near.matches('button.line') && !near.matches('.secret'), part = doc.createDocumentFragment(); let k = 0;
      for (const o of mine) { if (o.s - from > k) part.append(node.data.slice(k, o.s - from)); const span = doc.createElement('span'); span.className = `w w-${o.k}${tap ? ' w-tap' : ''}${light ? ' w-on' : ''}`; span.textContent = node.data.slice(o.s - from, o.e - from); if (tap) span.wordInfo = {o, text: flat, s: o.s, e: o.e, sentence}; part.append(span); k = o.e - from; }
      if (k < node.data.length) part.append(node.data.slice(k)); node.replaceWith(part);
    }
  }
  function paint(root) {
    if (!isOn() || !root?.isConnected) return;
    for (const el of [...(root.matches?.('[lang="it"]') ? [root] : []), ...root.querySelectorAll('[lang="it"]')]) { if (el.closest(SKIP) || el.parentElement.closest('[lang="it"]') || el.querySelector('.w')) continue; const nodes = textNodes(el).filter(n => { const own = n.parentElement.closest('[lang]'); return !own || own.lang === 'it'; }); if (nodes.length) wrap(nodes); }
    for (const n of textNodes(root)) { if (n.data.length < 6 || n.parentElement.closest('[lang="it"]') || !n.data.trim().includes(' ') || EN.test(n.data) || !IT.test(n.data)) continue; const mates = n.parentElement.parentElement; if (mates && /^(B|I|EM|STRONG|MARK)$/.test(n.parentElement.tagName) && EN.test(mates.textContent) && n.data.trim().split(/\s+/).length < 2) continue; wrap([n]); }
  }
  function watch(root) {
    let due = 0; const seen = new MutationObserver(() => { if (!due) { due = 1; Promise.resolve().then(run); } });
    const opts = {childList: true, subtree: true, characterData: false};
    const run = () => { due = 0; seen.disconnect(); try { paint(root); } catch (err) { console.warn(err); } seen.observe(root, opts); };
    if (!sleep.has(root)) { sleep.add(root); run(); }
    root.ownerDocument.addEventListener('click', e => { const span = e.target.closest?.('.w-tap'); if (!span?.wordInfo || !isOn()) return; e.preventDefault(); e.stopImmediatePropagation(); open(span.wordInfo, root.ownerDocument !== document); }, true);
  }

  /* ---------- The explanation ---------- */
  const NAMES = ['Now', 'Past', 'Future', 'Used to', 'Would', 'Right now', 'Had done', 'Will have done'];
  const TELL = {0: ['N', 'Now', 'What happens now or usually (presente).'], 1: ['P', 'Past', 'It is finished (passato prossimo).'], 2: ['F', 'Future', 'It will happen (futuro).'], 3: ['P', 'Past', 'What used to happen, or how things were (imperfetto).'], 4: ['', 'Would', 'What somebody would do, also for polite wishes (condizionale).'], 5: ['N', 'Right now', 'It is happening at this moment: stare + -ando / -endo.'], 6: ['P', 'Past', 'It had already happened before something else in the past.'], 7: ['F', 'Future', 'It will be finished by then.'],
    inf: ['', 'Basic form', 'The name of the verb: “to …”. You use it after another verb (voglio, posso, devo) or after per, di, a, da.'], ger: ['', '-ing form', 'While doing something, or by doing it.'], pp: ['P', 'Past form', 'The past form (participle). It makes the past with avere or essere, and it can also describe something, like “closed” or “made”.'],
    imp: ['', 'Do it!', 'You ask or tell somebody to do it (imperativo).'], cong: ['', 'Special form', 'The congiuntivo. It comes after words like “penso che, spero che, benché”. With Lei it is a polite request: “Scusi!”, “Prenda!”.'], congi: ['', 'If …', 'Used after “se” for something not real: “se avessi tempo” = if I had time.'], rem: ['P', 'Story past', 'The past of books and old stories (passato remoto).'],
    pastinf: ['P', 'Past', '“To have done” it: avere or essere in the basic form + the past form.'], wouldhave: ['P', 'Would have', 'What somebody would have done.'], congp: ['P', 'Past after che', 'The past after “penso che, spero che …”.'], congt: ['P', 'If … had', 'Used after “se”: “se avessi saputo” = if I had known.'], wasdoing: ['P', 'Past', 'It was happening at that moment: stare in the past + -ando / -endo.']};
  const WHO = ['io', 'tu', 'lui, lei', 'noi', 'voi', 'loro'], CLIT_EN = {mi: 'me, to me', ti: 'you, to you', ci: 'us, or there', vi: 'you all', lo: 'him, it', la: 'her, it', li: 'them', le: 'them, or to her', gli: 'to him, to them', ne: 'of it, of them', si: 'oneself'};
  let T = null, sheet = null, focus = null;
  /* "I have woken up" is right, but people say "I woke up". */
  const simple = (verb, out) => { const word = verb.en.replace(/^to /, '').split(/\s*[/;,]\s*/)[0].split(' ')[0], past = EN_IR[word]?.[1]; return out.replace(/\b(have|has) (\S+)/, (all, h, part) => word === 'be' ? /^I |^He/.test(out) ? 'was' : 'were' : past || part); };
  const say = text => audioBtn(text), en = (verb, t, p) => { try { const out = englishForm(verb, t, p); return /^English meaning/.test(out) ? '' : t === 1 ? simple(verb, out) : out; } catch (err) { return ''; } };
  const row = (it, enText, here, chip = '') => `<div class="ws-row ${chip ? 'three' : ''} ${here ? 'here' : ''}">${chip}<span><b lang="it">${it}</b><small>${esc(enText || '')}</small></span>${say(it.replace(/<[^>]*>/g, ''))}</div>`;
  const toBe = verb => 'to ' + verb.en.replace(/^to /, '');
  function here(info) { const a = info.text; let s = info.s, e = info.e; const cut = /[.!?|→\n]/; while (s > 0 && !cut.test(a[s - 1])) s--; while (e < a.length && !cut.test(a[e])) e++; if (/[.!?]/.test(a[e] || '')) e++; const line = a.slice(s, e); return {html: `${esc(a.slice(s, info.s)).trimStart()}<mark>${esc(a.slice(info.s, info.e))}</mark>${esc(a.slice(info.e, e)).trimEnd()}`, line: line.trim()}; }
  const inSentence = (info, more) => { const h = here(info); return `<section><h2>In this sentence</h2><p class="ws-say" lang="it">${h.html} ${say(h.line)}</p>${more}</section>`; };
  const head = (kind, label, title, sub, speak = title) => `<header class="ws-head ${kind}"><small>${label}</small><h1 lang="it">${esc(title)} ${say(speak)}</h1><p>${sub}</p></header>`;

  function verbPage(info) {
    const main = info.o.main && !info.self ? info.o.main : info.o, o = main, verb = wordKit.verb(o.v), base = baseOf(o.v), t = o.t, people = (o.all || []).filter(p => p !== undefined), p = people[0] ?? 0;
    if (T.tab === undefined) T.tab = typeof t === 'number' ? t : t === 'wouldhave' ? 4 : t === 'pp' ? 1 : 0;
    const tell = o.passive && (o.t === 1 || o.t === 6 || o.t === 7) ? [o.t === 7 ? 'F' : o.t === 6 ? 'P' : 'N', o.t === 7 ? 'Future' : o.t === 6 ? 'Past' : 'How it is', 'essere + the past form: it says how something is, or what is done to it, like “is closed”, “is made”.'] : TELL[t];
    const words = o.helpWord ? [o.cl, o.helpWord, o.w].filter(Boolean).join(' ').toLowerCase() : [o.cl, o.w].filter(Boolean).join(' '), known = typeof t === 'number' && !o.passive ? people.map(q => en(verb, t, q)).filter(Boolean) : [];
    const helper = o.helpWord ? `<p><b lang="it" data-plain>${esc(o.helpWord.toLowerCase())}</b> comes from <b lang="it">${o.aux}</b> and helps to build it. <b lang="it" data-plain>${esc(o.w.toLowerCase())}</b> comes from <b lang="it">${o.v}</b>.${o.aux === 'essere' && !o.passive ? ' With essere the end changes: -o for a man, -a for a woman, -i or -e for more people.' : ''}</p>` : '';
    const tail = o.tail ? `<p>The end <b lang="it">-${o.tail}</b> is a small pronoun: ${CLIT_EN[o.tail] || 'two small pronouns together'}.</p>` : '';
    const self = o.v.endsWith('si') ? '<p>This verb goes with mi, ti, si, ci, vi: the person does it to himself or herself.</p>' : '';
    const pp = (IRREG[base] || [])[1] || conj(o.v, 1, 0).split(' ').pop(), ger = conj(o.v, 5, 0).split(' ').pop(), aux = ESSERE_VERBS.has(base) || o.v.endsWith('si') ? 'essere' : 'avere', f = window.wordWoman;
    const line = (k, q, day) => row(`${day} ${esc(conj(o.v, k, q, f))}`, en(verb, k, q), false, `<i class="ws-time ${TELL[k][0]}" style="font-style:normal;text-align:center">${TELL[k][1]}</i>`);
    const swap = info.o.main ? `<button class="ws-link" data-ws="self">See the helper verb: ${esc(info.o.v)}</button>` : info.self ? `<button class="ws-link" data-ws="main">Back to ${esc(info.o.main?.v || '')}</button>` : '';
    return head('verb', 'Verb', words, `from <b lang="it">${esc(o.v)}</b> · ${esc(toBe(verb))}`) +
      inSentence(info, `<p><span class="ws-time ${tell[0]}">${tell[1]}</span> ${known.length ? `<b>${esc([...new Set(known)].join(' / '))}</b>` : ''}</p><p>${tell[2]}</p>${typeof t === 'number' && !o.passive && people.length ? `<p>Person: <b lang="it">${people.map(q => WHO[q]).join(' or ')}</b></p>` : ''}${helper}${tail}${self}${swap}`) +
      `<section><h2>Yesterday, today, tomorrow</h2>${line(1, p, 'Ieri')}${line(0, p, 'Oggi')}${line(2, p, 'Domani')}</section>` +
      `<section><h2>All forms of <span lang="it">${esc(o.v)}</span></h2><div class="ws-tabs" role="group" aria-label="Time">${NAMES.map((n, k) => `<button data-ws="tab" data-n="${k}" aria-pressed="${k === T.tab}">${n}</button>`).join('')}</div>${WHO.map((who, q) => { const form = conj(o.v, T.tab, q, f); return `<div class="ws-row three ${T.tab === t && people.includes(q) && !o.passive ? 'here' : ''}"><span lang="it">${who}</span><span><b lang="it">${esc(form)}</b><small>${esc(en(verb, T.tab, q))}</small></span>${say(form)}</div>`; }).join('')}</section>` +
      `<section><h2>Three words to remember</h2>${row(esc(o.v), toBe(verb))}${row(esc(pp), `past form, with ${aux}`)}${row(esc(ger), 'the -ing form')}</section>`;
  }
  const SMALL = {ne: ['of it, of them, some', 'Ne vuoi un po’?', 'Do you want some (of it)?'], ci: ['there, to it', 'Ci vado domani.', 'I am going there tomorrow.'], 'c’': ['there (c’è = there is)', 'C’è un bar qui?', 'Is there a bar here?'], si: ['himself, herself, themselves; or “people, one”', 'Si alza alle sei.', 'He gets up at six.'], sé: ['himself, herself', 'Pensa solo a sé.', 'He only thinks of himself.'],
    glielo: ['it to him, it to her, it to them', 'Glielo dico io.', 'I will tell him (it).'], me: ['me; or “to me” before lo, la, ne', 'Me lo dai?', 'Will you give it to me?'], te: ['you; or “to you” before lo, la, ne', 'Te lo dico dopo.', 'I will tell you (it) later.'], ce: ['there; or “to us” before lo, la, ne', 'Ce ne sono due.', 'There are two of them.'], ve: ['to you all, before lo, la, ne', 'Ve lo porto.', 'I will bring it to you.'], se: ['oneself, before lo, la, ne', 'Se ne va.', 'He is leaving.']};
  const UN = [['un', 'masculine', 'un libro · un amico', 'a book · a friend'], ['uno', 'masculine, before s + consonant, z, gn, ps', 'uno studente · uno zaino', 'a student · a backpack'], ['una', 'feminine', 'una casa', 'a house'], ['un’', 'feminine, before a vowel', 'un’amica', 'a friend (woman)']];
  const full = {'m’': 'mi', 't’': 'ti', 's’': 'si', 'v’': 'vi', 'n’': 'ne'};
  function artPage(info) {
    const w = info.o.w.toLowerCase().replace("'", '’'), art = helpersData.ART[w], one = UN.find(x => x[0] === w);
    return head('art', 'Article', w, art ? `the · ${art[1]}` : `a, an · ${one?.[1] || ''}`) + inSentence(info, `<p>${art ? `<b lang="it">${w}</b> means “the”. Use it ${esc(art[2])}.` : `<b lang="it">${w}</b> means “a / an”.`}</p>`) +
      `<section><h2>The = seven words</h2>${Object.values(helpersData.ART).map(a => row(esc(a[3].split(' · ')[0].replace(/ \(.*/, '')), `${a[1]}, ${a[2]}`, a[0] === w)).join('')}</section><section><h2>A, an = four words</h2>${UN.map(a => row(a[2], `${a[1]} · ${a[3]}`, a[0] === w)).join('')}</section>`;
  }
  function prepPage(info) {
    const {base, art} = info.o, w = info.o.w.toLowerCase().replace("'", '’'), join = helpersData.PREPS.find(x => x.id === base), group = prepositionData.GROUPS.find(x => x.id === base || x.id.startsWith(base)), mean = join?.en || group?.en || '';
    const more = T.more ? 99 : 8;
    return head('prep', 'Preposition', w, art ? `<b lang="it">${base} + ${art}</b> · ${esc(join?.merged || mean)}` : esc(mean)) +
      inSentence(info, art ? `<p><b lang="it">${base}</b> = ${esc(mean)}</p><p><b lang="it">${art}</b> = the</p><p>Together they become one word: <b lang="it">${w}</b>.</p>` : `<p><b lang="it">${base}</b> = ${esc(mean)}</p>`) +
      (group?.tip ? `<section><h2>How to think</h2><p>${group.tip}</p></section>` : '') + (join ? `<section><h2><span lang="it">${base}</span> + the</h2>${join.rows.map(r => row(`${r[0]} · ${esc(r[3])}`, `${base} + ${r[1]} · ${r[4]}`, r[0] === w)).join('')}</section>` : '') +
      (group ? `<section><h2>Everyday phrases with <span lang="it">${base}</span></h2>${group.rows.slice(0, more).map(r => row(esc(r.it), `${r.phrase} = ${r.en}`)).join('')}${!T.more && group.rows.length > more ? '<button class="ws-link" data-ws="more">Show all</button>' : ''}</section>` : '');
  }
  function pronPage(info) {
    const raw = info.o.w.toLowerCase().replace("'", '’'), w = full[raw] || raw, own = pronounData.POSS.map(x => [x, x.rows.find(r => r[0] === w)]).find(x => x[1]);
    if (own || info.o.own) { const [set, hit] = own || [pronounData.POSS.find(x => x.id === 'loro') || pronounData.POSS[0], null]; return head('pron', 'Whose is it?', w, esc(set.en)) + inSentence(info, `<p>It says who the thing belongs to. ${hit ? `This form goes with a <b>${hit[2]}</b> noun: the end follows the thing, not the owner.` : 'This word never changes.'}</p>`) + `<section><h2>All forms: ${esc(set.en)}</h2>${set.rows.map(r => row(esc(r[4]), `${r[0]} · ${r[2]} · ${r[5]}`, r === hit)).join('')}</section>`; }
    const JOB = {subject: 'who does it', direct: 'who or what receives it', indirect: 'to or for somebody', prep: 'after con, per, di, a …', refl: 'myself, yourself …'}, rows = pronounData.PERSONS.flatMap(x => x.rows.filter(r => r[0] === w).map(r => [x, r])), person = rows[0]?.[0], small = SMALL[w] || (/^gli(el|e)/.test(w) ? SMALL.glielo : null);
    return head('pron', 'Pronoun', raw, esc(small?.[0] || person?.en || '')) + inSentence(info, `<p>A pronoun stands for a person or a thing, so you do not repeat the name.</p>${small ? `<p class="ws-say" lang="it">${esc(small[1])}</p><p>${esc(small[2])}</p>` : ''}`) +
      (rows.length ? `<section><h2>What <span lang="it">${esc(w)}</span> can mean</h2>${rows.map(([, r]) => row(esc(r[2]), `${JOB[r[1]] || r[1]} · ${r[3]}`)).join('')}</section>` : '') + (person ? `<section><h2>All words for “${esc(person.en)}”</h2>${person.rows.filter(r => r[0] !== w).map(r => row(esc(r[2]), `${r[0]} · ${JOB[r[1]] || r[1]} · ${r[3]}`)).join('')}</section>` : '');
  }
  const key = () => `<section><h2>Word colours</h2><p class="ws-key"><span class="w w-verb">verb</span><span class="w w-prep">preposition</span><span class="w w-art">article</span><span class="w w-pron">pronoun</span></p></section>`;
  function draw() { const o = T.info.o, page = {verb: verbPage, art: artPage, prep: prepPage, pron: pronPage}[o.k](T.info); sheet.innerHTML = `<div class="ws-in"><div class="ws-top"><button class="ws-back" data-ws="back">← Back to the ${T.talk ? 'conversation' : 'page'}</button></div>${page.replace('</section>', '</section>' + (window.myWords?.sheet(T.info) || ''))}${key()}</div>`; }
  function open(info, talk) {
    if (!sheet) { sheet = document.createElement('div'); sheet.id = 'wordSheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'Word explanation'); sheet.className = 'studio'; sheet.tabIndex = -1; document.body.append(sheet);
      sheet.addEventListener('click', e => { const b = e.target.closest('[data-ws]'); if (!b) return; const d = b.dataset, y = sheet.scrollTop, x = sheet.querySelector('.ws-tabs')?.scrollLeft; if (d.ws === 'back') return close(); if (d.ws === 'tab') T.tab = +d.n; if (d.ws === 'more') T.more = true; if (d.ws === 'self') { T.info = {...T.info, self: true}; T.tab = undefined; } if (d.ws === 'main') { T.info = {...T.info, self: false}; T.tab = undefined; } draw(); sheet.scrollTop = ['self', 'main'].includes(d.ws) ? 0 : y; const bar = sheet.querySelector('.ws-tabs'); if (bar && d.ws === 'tab') bar.scrollLeft = x; });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) close(); }); }
    stopSpeak(); focus = document.activeElement; T = {info, talk}; sheet.hidden = false; document.body.classList.add('ws-open'); draw(); sheet.scrollTop = 0; const bar = sheet.querySelector('.ws-tabs'), on = bar?.querySelector('[aria-pressed="true"]'); if (on) bar.scrollLeft = on.offsetLeft - bar.offsetLeft - 16; sheet.focus({preventScroll: true});
  }
  function close() { stopSpeak(); sheet.hidden = true; document.body.classList.remove('ws-open'); try { focus?.focus({preventScroll: true}); } catch (err) { /* the old place is gone */ } }

  /* ---------- Switch in Profile ---------- */
  window.wordsToggle = () => { state.words = !isOn(); save(); render(); };
  const oldProfile = VIEWS.profile4;
  VIEWS.profile4 = () => { const html = oldProfile(), at = html.indexOf('</section>') + 10; return html.slice(0, at) + `<section class="card words-card"><h2>Coloured words</h2><p class="ws-key"><span class="w w-verb">verb</span><span class="w w-prep">preposition</span><span class="w w-art">article</span><span class="w w-pron">pronoun</span></p><p>Tap a coloured word in a sentence to see why it is there.</p><button role="switch" aria-checked="${isOn()}" class="${isOn() ? 'active' : ''}" onclick="wordsToggle()">${isOn() ? 'On' : 'Off'}</button></section>` + html.slice(at); };
  window.wordColors = {paint, watch, open, close};
  watch($('page')); if ($('globalResults')) watch($('globalResults'));
  render();
})();
