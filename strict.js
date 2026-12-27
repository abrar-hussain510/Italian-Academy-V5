'use strict';

/* Strict Italian checks added to the sentence coach: missing prepositions, any verb that does not match its subject,
   two conjugated verbs together, missing verbs and words that look misspelt.
   Tested against the app's own correct sentences in tools/check-strict.py. */
(function () {
  const APOS = /[’‘ʼ`´]/g;
  const clean = text => String(text || '').normalize('NFC').replace(APOS, "'");
  const splitWords = text => (clean(text).toLowerCase().match(/[a-zàèéìíòóùú]+'?/g) || []);
  let forms = null, lexicon = null, byLength = null;

  /* form -> [{verb, tense, persons}] for one-word tenses */
  function verbForms() {
    if (forms) return forms;
    forms = new Map();
    const add = (form, verb, tense, person) => {
      const key = clean(form).toLowerCase().replace(/^(mi|ti|si|ci|vi) /, '');
      if (!key || key.includes(' ')) return;
      if (!forms.has(key)) forms.set(key, []);
      const row = forms.get(key).find(item => item.verb === verb && item.tense === tense);
      if (row) row.persons.add(person); else forms.get(key).push({verb, tense, persons: new Set([person])});
    };
    VERBS.forEach(verb => [0, 2, 3, 4].forEach(tense => { for (let p = 0; p < 6; p++) { try { add(conj(verb.it, tense, p), verb.it, tense, p); } catch (e) {} } }));
    return forms;
  }
  function words() {
    if (lexicon) return lexicon;
    lexicon = new Set('zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove venti trenta quaranta cinquanta sessanta settanta ottanta novanta cento mille'.split(' '));
    const add = text => splitWords(text).forEach(word => { lexicon.add(word); lexicon.add(word.replace(/'$/, '')); });
    verbForms().forEach((_, form) => lexicon.add(form));
    VERBS.forEach(verb => { add(verb.it); [1, 5].forEach(tense => { for (let p = 0; p < 6; p++) [false, true].forEach(f => { try { add(conj(verb.it, tense, p, f)); } catch (e) {} }); }); });
    LESSONS.forEach(lesson => { add(lesson.it); (lesson.vocab || []).forEach(item => add(item.it)); });
    lessonWorkshops.forEach(lesson => {
      (lesson.words || []).forEach(row => { add(row[0]); add(row[2]); add(row[4]); });
      (lesson.dialogue || []).forEach(row => add(row[1])); (lesson.patterns || []).forEach(row => add(row[0])); (lesson.registers || []).forEach(row => add(row[1]));
      add(lesson.reading?.[0]); add(lesson.listening?.[0]); add(lesson.verb?.[1]); add(lesson.writing?.[1]); add(lesson.explanation?.[0]); add(lesson.pronunciation?.[1]);
      (lesson.corrections || (lesson.correction ? [lesson.correction] : [])).forEach(row => add(row[1]));
    });
    everyday6.forEach(row => { add(row[1]); add(row[3]); }); familyRows.forEach(row => add(row.it));
    VISUAL.forEach(group => group.items.forEach(item => { add(item[0]); add(item[3]); })); NATIVE.forEach(group => group.phrases.forEach(item => add(item[0])));
    HR.forEach(item => { add(item.a); add(item.q); }); window.prepositionData?.sentences.forEach(add); window.nativeTalkData?.sentences.forEach(add); window.wordBookSentences?.forEach(add); CITIES.forEach(add); COUNTRIES.forEach(add);
    return lexicon;
  }
  function known(word) {
    const all = words(), base = word.replace(/'$/, '');
    if (all.has(word) || all.has(base) || base.length < 4) return true;
    const stem = base.slice(0, -1);
    if (/[aeio]$/.test(base) && ['a', 'e', 'i', 'o'].some(end => all.has(stem + end))) return true;
    if (/[cg]h[ei]$/.test(base) && ['o', 'a'].some(end => all.has(base.slice(0, -2) + end))) return true;
    if (/mente$/.test(base) || /issim[aeio]$/.test(base)) return true;
    const clitic = base.match(/^(.+?)(?:glielo|gliela|gliene|me|te|ce|ve|gli|mi|ti|si|ci|vi|lo|la|li|le|ne){1,2}$/);
    return !!clitic && [clitic[1], clitic[1] + 'e', clitic[1] + 're'].some(item => all.has(item));
  }
  function distance(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 9;
    let row = Array.from({length: b.length + 1}, (_, i) => i), before = null;
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) {
        next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (before && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
      }
      before = row; row = next;
    }
    return row[b.length];
  }
  const everyday = new Set('domani oggi ieri stasera casa lavoro sempre adesso mangiare andare prima dopo anche perché quando dove molto poco grazie treno strada scuola tempo giorno sera mattina'.split(' '));
  function nearest(word) {
    const base = word.replace(/'$/, '');
    if (!byLength) { byLength = new Map(); words().forEach(item => { if (!byLength.has(item.length)) byLength.set(item.length, []); byLength.get(item.length).push(item); }); }
    const near = [-1, 0, 1].flatMap(gap => byLength.get(base.length + gap) || []).filter(item => item.length > 3 && distance(base, item) === 1);
    return near.sort((x, y) => everyday.has(y) - everyday.has(x) || (y[0] === base[0]) - (x[0] === base[0]) || (y.length === base.length) - (x.length === base.length))[0] || '';
  }

  const GO = new Set(['andare', 'venire', 'arrivare', 'tornare', 'ritornare', 'abitare', 'vivere', 'restare', 'rimanere', 'partire', 'trasferirsi']);
  const GONE = /^(andat|venut|arrivat|tornat|ritornat|partit|rimast|restat)[oaie]$/;
  const PLACES = {casa: 'a casa', lavoro: 'al lavoro', scuola: 'a scuola', ufficio: 'in ufficio', banca: 'in banca', mare: 'al mare', ospedale: 'in ospedale', stazione: 'alla stazione',
    supermercato: 'al supermercato', ristorante: 'al ristorante', letto: 'a letto', centro: 'in centro', farmacia: 'in farmacia', palestra: 'in palestra', cinema: 'al cinema', bar: 'al bar',
    mercato: 'al mercato', montagna: 'in montagna', medico: 'dal medico', dottore: 'dal dottore', dentista: 'dal dentista', treno: 'in treno', macchina: 'in macchina', autobus: 'in autobus'};
  const TIME = new Set('domani oggi ieri stasera stamattina stanotte adesso ora subito sempre spesso dopo poi presto tardi anche ancora già mai più qualche volta'.split(' '));
  const SUBJECT = {io: 0, tu: 1, lui: 2, lei: 2, noi: 3, voi: 4, loro: 5};
  const SMALL = new Set("non mi ti si ci vi lo la li le ne l' c' m' t' s' v' n' anche sempre spesso già ancora me te ce ve se gli".split(' '));
  const PREP = new Set('a ad con per di da in su tra fra come senza verso contro secondo anche e o né il la i le un una al del dal nel sul alla della dalla nella sulla ai dei agli degli alle delle'.split(' '));
  const MODAL = new Set(['potere', 'volere', 'dovere']);
  const NOT_VERB = new Set('sei sono stato stata porta conto parti parte volta volto lista visita cura prova via fine resta posta sera cena pranzo ora arrivo ritorno lavoro lavori ordine costo costi aiuto uso gioco bisogno cambio invito inviti vista vini viaggi viaggio'.split(' '));

  /* Common regular verbs that have no page in the app. They still count as a verb in the sentence. */
  const PRESENT = new Set('restare cenare pranzare cucinare camminare guidare giocare cantare ballare nuotare viaggiare visitare affittare riposare sperare continuare lasciare portare passare entrare girare contare imparare cominciare iniziare aiutare incontrare invitare ordinare pagare cercare provare riparare pulire spedire preferire vendere correre ridere piangere'.split(' ').flatMap(verb => {
    const stem = verb.slice(0, -3), are = verb.endsWith('are');
    return ['o', 'i', ...(are ? ['a', 'ate', 'ano'] : ['e', 'ete', 'ite', 'ono', 'isco', 'isci', 'isce', 'iscono'])].map(end => (stem + (/[cg]$/.test(stem) && are && end === 'i' ? 'h' : '') + end).replace(/ii$/, 'i'));
  }));
  function strictIssues(text) {
    const source = clean(text), out = [];
    const tokens = [...source.matchAll(/[A-Za-zÀ-ÿ]+'?|[.!?;:,]/g)].map(hit => ({raw: hit[0], at: hit.index, w: hit[0].toLowerCase()}));
    const map = verbForms(), stop = token => !token || /^[.!?;:,]$/.test(token.w);
    const add = (from, to, right, explanation, type) => out.push({start: tokens[from].at, end: tokens[to].at + tokens[to].raw.length, wrong: source.slice(tokens[from].at, tokens[to].at + tokens[to].raw.length), right, explanation, type});
    tokens.forEach((token, i) => {
      if (stop(token)) return;
      const rows = map.get(token.w) || [];
      /* vado Milano, abito Roma, sono andato casa */
      const moving = GONE.test(token.w) ? {verb: token.w.startsWith('partit') ? 'partire' : 'andare'} : rows.find(row => GO.has(row.verb));
      if (moving && !(token.w === 'partite' && PREP.has(tokens[i - 1]?.w))) {
        let j = i + 1;
        while (tokens[j] && TIME.has(tokens[j].w)) j++;
        const place = tokens[j];
        if (!stop(place)) {
          const last = stop(tokens[j + 1]) || TIME.has(tokens[j + 1].w) || /^(con|per|in|a|alle|ogni|e|perché|da|la|il|di|ma|quando)$/.test(tokens[j + 1].w);
          let right = '';
          if (CITIES.includes(place.w)) right = (moving.verb === 'partire' ? 'per ' : 'a ') + place.raw;
          else if (COUNTRIES.includes(place.w)) right = (moving.verb === 'partire' ? 'per ' : 'in ') + place.raw;
          else if (PLACES[place.w] && last) right = PLACES[place.w];
          /* abito Cressa: a town the list does not have. Not after arriva or viene, where a name can be the subject. */
          else if (/^[A-ZÀ-Ý]/.test(place.raw) && !known(place.w) && ['abitare', 'vivere', 'andare'].includes(moving.verb) && !GONE.test(token.w) && !rows.every(row => row.persons.has(2))) right = 'a ' + place.raw;
          if (right) add(j, j, right, `A small word is missing. After ${token.w}, say “${token.w} ${right}”.`, 'preposition');
        }
      }
      /* io va, tu mangio */
      if (token.w in SUBJECT && !(tokens[i - 1] && PREP.has(tokens[i - 1].w))) {
        let j = i + 1;
        while (tokens[j] && SMALL.has(tokens[j].w)) j++;
        const verb = tokens[j], options = verb && map.get(verb.w), person = SUBJECT[token.w];
        if (!stop(verb) && options && !(token.w === 'loro' && NOT_VERB.has(verb.w)) && !options.some(row => row.persons.has(person))) {
          const row = options.find(item => item.tense === 0) || options[0], right = clean(conj(row.verb, row.tense, person)).replace(/^(mi|ti|si|ci|vi) /, '');
          add(j, j, right, `With “${token.w}”, the verb ${row.verb} is “${right}”.`, 'agreement');
        }
      }
      /* voglio mangio */
      if (rows.some(row => MODAL.has(row.verb)) && !stop(tokens[i + 1])) {
        const next = tokens[i + 1], after = map.get(next.w);
        if (after && !/(re|rsi|rmi|rti|rci|rvi|rlo|rla|rli|rle|rne)$/.test(next.w) && !NOT_VERB.has(next.w) && !SMALL.has(next.w) && !words().has('il ' + next.w) && after.every(row => !MODAL.has(row.verb))) {
          const row = after[0];
          add(i + 1, i + 1, row.verb, `After ${token.w}, use the basic form of the verb: “${token.w} ${row.verb}”.`, 'verb form');
        }
      }
      /* dumani */
      const first = i === 0 || /[.!?]/.test(tokens[i - 1].w), name = /^[A-ZÀ-Ý]/.test(token.raw) && !first;
      if (!name && !known(token.w)) {
        const guess = nearest(token.w);
        if (guess) add(i, i, guess, `I don’t know the word “${token.raw}”. Did you mean “${guess}”? If it is a name, ignore this.`, 'spelling');
      }
    });
    /* Domani a Milano: a time word or a subject, but no verb */
    const plain = tokens.filter(token => !stop(token)), hasVerb = plain.some(token => map.has(token.w) || PRESENT.has(token.w) || /(are|ere|ire|arsi|ersi|irsi|ando|endo|iamo|at[oaie]|ut[oaie]|it[oaie])$/.test(token.w) || /^((?:va|fa|da|di|sta)(?:cci|mmi|tti|llo|lla|lli|lle|nne)|ecco|c'|c'è|buon.*|ciao|grazie|scusi|scusa)$/.test(token.w));
    if (!hasVerb && plain.length >= 3 && !/[?]/.test(source) && !/per favore|per piacere|prego|a domani/i.test(source) && (plain[0].w in SUBJECT || /^(domani|oggi|ieri|stasera)$/.test(plain[0].w)))
      out.push({start: 0, end: 0, wrong: source, right: '', explanation: 'I can’t find a verb. Every sentence needs one, for example vado, sono or ho.', type: 'verb'});
    return out;
  }
  window.strictIssues = strictIssues; window.appWords = words;
  window.unknownWords = text => [...new Set((clean(text).match(/[A-Za-zÀ-ÿ]+'?/g) || []).filter((word, index) => !(index && /^[A-ZÀ-Ý]/.test(word)) && !known(word.toLowerCase())))];

  const looseAnalyze = analyze;
  analyze = function (text) {
    const base = looseAnalyze(text);
    let issues = base.issues, corrected = base.corrected;
    /* Work on the corrected text, so nothing is reported twice. */
    const extra = strictIssues(corrected).filter(item => !issues.some(old => clean(old.wrong).toLowerCase().includes(item.wrong.toLowerCase()) && old.type === item.type));
    let result = clean(corrected);
    [...extra].filter(item => item.end).sort((x, y) => y.start - x.start).forEach(item => { result = result.slice(0, item.start) + (/^[A-ZÀ-Ý]/.test(item.wrong) && item.start === 0 ? item.right.charAt(0).toUpperCase() + item.right.slice(1) : item.right) + result.slice(item.end); });
    return {corrected: extra.length ? result : corrected, issues: [...issues, ...extra.map(({wrong, right, explanation, type}) => ({wrong, right: right || 'add a verb', explanation, type}))]};
  };

  const note = (boxId, text) => {
    const box = document.getElementById(boxId), odd = unknownWords(text);
    if (box && box.innerHTML && odd.length) box.insertAdjacentHTML('beforeend', `<p class="lp-hint">I could not check ${odd.length > 1 ? 'these words' : 'this word'}: <b lang="it">${esc(odd.join(', '))}</b></p>`);
  };
  const looseCoach = runCoach, looseOwn = lessonCheckOwn;
  runCoach = function () { looseCoach(); note('coachOut', $('coachInput').value); };
  lessonCheckOwn = function (id) { looseOwn(id); note('lpOwnOut', document.getElementById('lpOwn')?.value || ''); };

  /* ---------- Accept a spoken sentence only when every word is right and in order ---------- */
  const NUMBERS = 'zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove venti'.split(' ');
  const MOVABLE = new Set('domani oggi ieri stasera stamattina adesso ora'.split(' '));
  const tokens = text => lpTokens(text).map(word => /^\d+$/.test(word) && NUMBERS[+word] ? NUMBERS[+word] : word);
  window.sameSentence = function (target, heard) {
    const a = tokens(target), b = tokens(heard);
    if (a.join(' ') === b.join(' ')) return true;
    if (a.length !== b.length || a.length < 3) return false;
    const rest = list => list.filter(word => !MOVABLE.has(word)).join(' '), moved = list => list.filter(word => MOVABLE.has(word)).join(' ');
    const edge = MOVABLE.has(b[0]) || MOVABLE.has(b[b.length - 1]);
    return edge && moved(a) === moved(b) && moved(a) !== '' && rest(a) === rest(b);
  };
  window.sentenceGap = function (target, heard) {
    const want = tokens(target), pool = tokens(heard), missed = [];
    want.forEach(word => { const at = pool.indexOf(word); if (at >= 0) pool.splice(at, 1); else missed.push(word); });
    return {missed, extra: pool};
  };

  lessonRepeatScore = function (id, index, alternatives) {
    const target = speakModels(lessonWorkshops.get(id))[index], box = document.getElementById('lpRep' + index);
    if (!box) return;
    const good = alternatives.find(item => sameSentence(target, item)), heard = good || alternatives[0];
    const {missed, extra} = sentenceGap(target, heard);
    box.innerHTML = good ? `<b class="lp-yes">✓ Correct!</b> <span lang="it">${esc(heard)}</span>`
      : `<b class="lp-no">✗ Not correct yet.</b> You said: <span lang="it">“${esc(heard)}”</span>${missed.length ? `<br>Missing: <b lang="it">${esc(missed.join(', '))}</b>` : ''}${extra.length ? `<br>Not in the sentence: <b lang="it">${esc(extra.join(', '))}</b>` : ''}${!missed.length && !extra.length ? '<br>The words are right, but the order is different.' : ''}`;
    if (good) { state.speakingReps = (state.speakingReps || 0) + 1; addXP(2); }
  };

  lessonUseSpoken = function (id, heard, alternatives = [heard]) {
    const run = lessonRun(id), question = lessonWorkshops.get(id).questions[run.qi], status = document.getElementById('lpQuizMic');
    if (!question || Number.isInteger(run.picks[run.qi])) return;
    const choices = question[1];
    let option = choices.findIndex(choice => alternatives.some(item => sameSentence(choice, item)));
    if (option < 0) {
      const loose = lpMatchChoice(alternatives, choices), size = loose < 0 ? 0 : lpTokens(choices[loose]).length;
      const numbered = loose >= 0 && alternatives.some(item => !lpTokens(choices[loose]).some(word => lpTokens(item).includes(word)));
      if (loose >= 0 && lpChoiceLang(choices) === 'it-IT' && size > 2 && !numbered) {
        const {missed, extra} = sentenceGap(choices[loose], heard);
        if (status) status.textContent = `Not accepted yet. You said “${heard}”.${missed.length ? ` Missing: ${missed.join(', ')}.` : ''}${extra.length ? ` Not in the answer: ${extra.join(', ')}.` : ''} Say the whole sentence again.`;
        const field = document.getElementById('lpQuizSay');
        if (field) field.value = '';
        return;
      }
      option = loose;
    }
    if (option < 0) { if (status) status.textContent = `I heard “${heard}”, but it doesn’t match an answer. Say the whole answer, or tap it.`; return; }
    run.spoken = {...(run.spoken || {}), [run.qi]: heard};
    lessonPick(id, option);
  };
})();
