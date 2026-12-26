'use strict';

/* Coloured words: finds the verbs, prepositions, articles and pronouns inside Italian sentences. wordKit.tag(text) returns
   [{s, e, k, ...}] with k = verb | prep | art | pron. word-colors.js paints them and opens the explanations. */
(function () {
  /* The verb tables made these forms by the regular rule, but the verbs are irregular. */
  for (const [verb, form] of Object.entries({appendere: 'appeso', assistere: 'assistito', avvolgere: 'avvolto', coinvolgere: 'coinvolto', condividere: 'condiviso', distinguere: 'distinto', emergere: 'emerso', esistere: 'esistito', resistere: 'resistito', friggere: 'fritto', rivolgere: 'rivolto'})) IRREG[verb] = [(IRREG[verb] || [])[0] || '', form, ...(IRREG[verb] || []).slice(2)];
  IRREG.riempire = ['riempio riempi riempie riempiamo riempite riempiono', 'riempito'];
  IRREG.sciogliere = ['sciolgo sciogli scioglie sciogliamo sciogliete sciolgono', 'sciolto'];
  const set = text => new Set(text.trim().split(/\s+/));
  /* Verbs that sentences of the app use but the verb page does not list: infinitive:English:helper(E = essere):type or past participle */
  const MORE = `dispiacere:be sorry:E:dispiaciuto;accomodare:make comfortable;accomodarsi:come in, sit down:E;pregare:pray, ask;raccomandare:recommend;valere:be worth:E:valso;restare:stay:E;parere:seem:E:parso;bloccare:block;richiamare:call back;significare:mean;sbagliare:make a mistake;sbagliarsi:be wrong:E;bussare:knock;addormentare:put to sleep;addormentarsi:fall asleep:E;rubare:steal;occupare:occupy;occuparsi:take care of:E;staccare:detach, stop work;consigliare:advise;piantare:plant;conservare:keep;fissare:fix, set;capitare:happen:E;consumare:consume;consumarsi:wear out:E;squillare:ring;scherzare:joke;riavviare:restart;avvisare:let know;litigare:argue;saltare:jump, skip;scadere:expire:E:scaduto;arredare:furnish;ammalarsi:get ill:E;bruciare:burn;segnare:mark;regalare:give as a present;subire:undergo::isc;riprendere:resume::ripreso;sfuggire:escape:E;noleggiare:rent;rilevare:detect;affacciare:show;affacciarsi:look out:E;agire:act::isc;accompagnare:go with, take;allegare:attach;allentare:loosen;sorprendere:surprise::sorpreso;coltivare:grow (plants);scalare:climb;appoggiare:put down, lean;apprezzare:appreciate;ripartire:leave again:E;sciacquare:rinse;sfogliare:leaf through;denunciare:report;spettare:be up to:E;procedere:proceed;frequentare:attend;giurare:swear;tollerare:tolerate;convenire:be better, suit:E;supporre:suppose::supposto;inseguire:chase;rivedere:see again::rivisto;rivedersi:see each other again:E:rivisto;forare:drill, puncture;concimare:fertilise;soffiare:blow;zappare:hoe;cenare:have dinner;pranzare:have lunch;riparlare:talk again;ribattere:answer back;scappare:run away:E;dedurre:deduce::dedotto;rifare:do again::rifatto;offendere:offend::offeso;ritrovare:find again;trattenere:hold back;sorridere:smile::sorriso;tremare:tremble;sopportare:bear;espirare:breathe out;inspirare:breathe in;contraddire:contradict::contraddetto;stancare:tire;mollare:let go;riaccendere:turn on again::riacceso;smettere:stop::smesso;vomitare:vomit;emettere:issue::emesso;separare:separate;combinare:arrange, get up to;ricominciare:start again;imbiancare:whitewash, paint;protestare:protest;riflettere:reflect;indicare:show, point to;fischiare:whistle;innaffiare:water;sbadigliare:yawn;ignorare:ignore;rovinare:ruin;prevedere:expect, plan::previsto;posticipare:postpone;seccare:dry, annoy;sopprimere:cancel::soppresso;occorrere:be needed:E:occorso;esaurire:use up::isc;seminare:sow;convalidare:validate;fidarsi:trust:E;arrugginire:rust:E:isc;contestare:dispute;confidare:confide;coincidere:coincide::coinciso;rinviare:put off;legare:tie;riportare:bring back;piegare:fold;piegarsi:bend down:E;bagnare:wet;confessare:confess;rimpiangere:regret::rimpianto;convergere:converge;divergere:diverge;sorgere:rise:E:sorto;porgere:hand over::porto;affilare:sharpen;trattare:treat;trattarsi:be about:E;allargare:widen;recuperare:recover;lusingare:flatter;dissentire:disagree;scolare:drain;crescere:grow:E:cresciuto;inventare:invent;sbrigare:deal with;sbrigarsi:hurry up:E;accertare:check, make sure;sbattere:beat, slam;impilare:stack;deludere:disappoint::deluso;osare:dare;ritenere:think, believe;cogliere:pick, catch::colto;esagerare:exaggerate;scottare:burn, be hot;trapiantare:transplant;iscrivere:enrol::iscritto;iscriversi:sign up:E:iscritto;alternare:alternate;alternarsi:take turns:E;compiere:complete, turn (an age)::compiuto;marcire:rot:E:isc;concordare:agree;sfemminellare:remove side shoots;figurarsi:imagine (don’t worry):E;sdraiare:lay down;sdraiarsi:lie down:E;rientrare:come back:E;ragionare:reason;svitare:unscrew;arrendersi:give up:E:arreso;regolare:adjust;danneggiare:damage;abituare:accustom;abituarsi:get used to:E;diventare:become:E;cedere:give way;sottolineare:underline;illuminare:light up;verniciare:paint;soffriggere:fry gently::soffritto;spaventare:frighten;spaccare:split;pigliare:catch, get;stufare:fed up, stew;rivolgersi:speak to, turn to:E:rivolto;accontentare:satisfy;accontentarsi:be content:E;sposare:marry;sposarsi:get married:E;negare:deny;intestare:put in the name of;eleggere:elect::eletto;premere:press;ricaricare:recharge;alzarsi:get up:E;presentarsi:introduce oneself:E;vedersi:see each other, meet:E:visto;sbloccare:unlock;attivare:activate;cavare:pull out;cavarsela:manage, get by:E;gettare:throw;tacere:be silent::taciuto;raddrizzare:straighten;tentare:try;evadere:evade::evaso;gridare:shout;urlare:shout;odorare:smell;pulirsi:clean oneself:E:isc;asciugarsi:dry oneself:E;trovarsi:be, find oneself:E;farsi:do for oneself:E;mettersi:put on, start:E:messo;togliersi:take off:E:tolto;chiedersi:wonder:E:chiesto;riposarsi:rest:E;muoversi:move:E:mosso;aspettarsi:expect:E;perdersi:get lost:E:perso;rompersi:break:E:rotto;spostarsi:move:E;scusarsi:apologise:E;sbucare:come out:E;accorciare:shorten;pettinarsi:comb one’s hair:E;tagliarsi:cut oneself:E;rimettere:put back::rimesso;bruciarsi:burn oneself:E;farcela:manage, make it;stancarsi:get tired:E;scaldarsi:warm up:E`;
  /* Present and future of irregular verbs that MORE adds. */
  const SHAPE = {valere: ['valgo vali vale valiamo valete valgono', 'valso', 'varr'], parere: ['paio pari pare paiamo parete paiono', 'parso', 'parr'], dispiacere: ['dispiaccio dispiaci dispiace dispiacciamo dispiacete dispiacciono', 'dispiaciuto'],
    convenire: ['convengo convieni conviene conveniamo convenite convengono', 'convenuto', 'converr'], supporre: ['suppongo supponi suppone supponiamo supponete suppongono', 'supposto', 'supporr', 'supponendo', 'supponevo supponevi supponeva supponevamo supponevate supponevano'],
    rivedere: ['', 'rivisto', 'rivedr'], prevedere: ['', 'previsto'], rifare: ['rifaccio rifai rifà rifacciamo rifate rifanno', 'rifatto', 'rifar', 'rifacendo', 'rifacevo rifacevi rifaceva rifacevamo rifacevate rifacevano'],
    contraddire: ['contraddico contraddici contraddice contraddiciamo contraddite contraddicono', 'contraddetto', 'contraddir', 'contraddicendo', 'contraddicevo contraddicevi contraddiceva contraddicevamo contraddicevate contraddicevano'],
    dedurre: ['deduco deduci deduce deduciamo deducete deducono', 'dedotto', 'dedurr', 'deducendo', 'deducevo deducevi deduceva deducevamo deducevate deducevano'], trattenere: ['trattengo trattieni trattiene tratteniamo trattenete trattengono', 'trattenuto', 'tratterr'],
    ritenere: ['ritengo ritieni ritiene riteniamo ritenete ritengono', 'ritenuto', 'riterr'], cogliere: ['colgo cogli coglie cogliamo cogliete colgono', 'colto'], compiere: ['compio compi compie compiamo compite compiono', 'compiuto', '', '', 'compivo compivi compiva compivamo compivate compivano'],
    tacere: ['taccio taci tace tacciamo tacete tacciono', 'taciuto']};
  /* Forms with no page of their own: story past (passato remoto) and a few short forms. */
  const REMOTE = {fu: ['essere', 2], furono: ['essere', 5], fui: ['essere', 0], nacque: ['nascere', 2], conobbi: ['conoscere', 0], conobbe: ['conoscere', 2], fece: ['fare', 2], feci: ['fare', 0], rimasi: ['rimanere', 0], disse: ['dire', 2], ebbe: ['avere', 2], ebbi: ['avere', 0], venne: ['venire', 2], vide: ['vedere', 2], prese: ['prendere', 2], andò: ['andare', 2], morì: ['morire', 2]};
  const SHORT = {far: 'fare', aver: 'avere', poter: 'potere', dir: 'dire', esser: 'essere', voler: 'volere', dover: 'dovere', saper: 'sapere', andar: 'andare', star: 'stare', dar: 'dare', vuol: ['volere', 0, 2], veduto: ['vedere', 'pp'], 'va’': ['andare', 'imp', 1], 'fa’': ['fare', 'imp', 1], 'di’': ['dire', 'imp', 1], 'da’': ['dare', 'imp', 1], 'sta’': ['stare', 'imp', 1], sii: ['essere', 'imp', 1], abbi: ['avere', 'imp', 1], siate: ['essere', 'imp', 4], abbiate: ['avere', 'imp', 4], sappi: ['sapere', 'imp', 1]};

  const BASE_PREP = set('di a da in con su per tra fra ad d’'), OTHER_PREP = set('senza dopo durante verso ogni qualche entro contro lungo fino presso tramite sotto sopra oltre');
  const MERGED = {}; const JOIN = {a: 'al allo all’ alla ai agli alle', da: 'dal dallo dall’ dalla dai dagli dalle', di: 'del dello dell’ della dei degli delle', in: 'nel nello nell’ nella nei negli nelle', su: 'sul sullo sull’ sulla sui sugli sulle', con: 'col coi'};
  for (const [prep, list] of Object.entries(JOIN)) list.split(' ').forEach((form, i) => { MERGED[form] = [prep, prep === 'con' ? ['il', 'i'][i] : ['il', 'lo', 'l’', 'la', 'i', 'gli', 'le'][i]]; });
  const SURE_ART = set('il i un uno una un’'), MAYBE_ART = set('lo la li le gli l’');
  const SUBJECT = {io: 0, tu: 1, lui: 2, lei: 2, noi: 3, voi: 4, loro: 5}, CLITIC = {mi: 0, ti: 1, si: 2, ci: 3, vi: 4, 'm’': 0, 't’': 1, 's’': 2, 'c’': 3, 'v’': 4};
  const PRON = set('io tu lui lei noi voi mi ti si ci vi ne me te sé se-lo m’ t’ s’ c’ v’ n’ glielo gliela glieli gliele gliene ce ve');
  const OWNER = set('mio mia miei mie tuo tua tuoi tue suo sua suoi sue nostro nostra nostri nostre vostro vostra vostri vostre');
  const POINT = set('questo questa questi queste quest’ quel quello quella quei quegli quelle quell’ quale quali quanto quanta quanti quante molto molta molti molte poco poca pochi poche tanto tanta tanti tante troppo troppa troppi troppe altro altra altri altre stesso stessa primo prima secondo seconda ultimo ultima nuovo nuova bel bella bello buon buona buono grande gran nessun nessuno nessuna alcun alcuni alcune qualsiasi due tre quattro cinque sette otto nove dieci venti trenta cento che mezza mezzo solito solita maggior miglior peggior vecchio vecchia piccolo piccola certo certa');
  const ADVERB = set('non oggi ieri domani adesso ora sempre spesso mai già ancora anche poi quando dove come perché se che chi cosa mentre qui qua lì là più meno molto bene allora forse stasera stamattina stanotte domattina e ma o però quindi così solo subito dopo prima finalmente normalmente ed di-solito perciò appena quasi pure oppure né neanche nemmeno mica proprio davvero purtroppo dunque infatti eppure cioè siccome anzi invece inoltre intanto comunque almeno lunedì martedì mercoledì giovedì venerdì sabato domenica stavolta altrimenti oramai ormai insomma tanto quanto cui quale');
  const SKIP = set('non già mai sempre ancora anche più appena proprio solo quasi sicuramente davvero tutti tutto tutte tutta mica pure bene male molto spesso subito finalmente poi ormai nemmeno neanche però forse già');
  const HELP_E = 'essere', HELP_A = 'avere';
  /* Forms that are also a noun, an adjective or an adverb. m f p q = singular o/e-type masculine, feminine, plural masculine, plural feminine; x = anything */
  const BOTH = {}; const both = (kind, text) => text.trim().split(/\s+/).forEach(word => { BOTH[word] = kind; });
  both('m', 'lavoro studio telefono arrivo abito perso conto letto aspetto posto negozio vivo corso presto cammino viaggio aperto affitto aiuto piacere uso controllo porto vestito documento candidato giro riso prodotto chiuso nuoto cambio passo gioco pago invio ascolto passato raccolto cotto sogno inizio continuo fermo suono volo merito aumento riposo pulito stretto taglio stiro parcheggio saluto scarico invito fumo incontro peso ricordo bollo utilizzo morto carico costo mancato registro completo trasporto motivo ritiro respiro assaggio ballo canto disegno mostro servo danno disturbo duro apparecchio cancello dovere potere mento permesso corretto promesso convinto preferito interessato fatto stato consiglio salto regalo resto bacio allenamento sorriso riassunto secco umano trattato pranzo sbaglio colloquio ammalato previsto sapere essere calcolo dubbio tiro compito credito dolore bisogno pesto spazzo tocco voto amo sbadiglio soffio fischio stacco avviso richiamo bagno litigo dato detto scritto sorpreso scherzo freno guasto rifiuto stampo ordino pianto condito pesco spreco rumore timbro turno mercato occupato rotto sfratto tuffo fiuto vero attimo spento acceso deciso rispetto impegno segno trucco visto messo preso attraverso verso entro telo riparo ritardo tratto cerco');
  both('f', 'parte porta volta costa taglia guarda cucina domanda prova visita misura mostra guida calma sveglia consegna firma conferma scusa sistema programma nevica dura mente pesca regola scopa lega cura cena stanza segna piega fine vista nascita entrata uscita fermata andata salita discesa partita promessa ricevuta scritta spesa risposta offerta scelta sfida cima gara lotta spazza spia stima sosta tosse fuga cassa stampa fila collega cerca marca paga pulita rotta chiusa aperta seconda sale prenota pratica modifica copia verifica ricerca apparecchia critica fabbrica carica musica ruota nota lista bolla coda conserva ordina sfoglia fissa pratica sega pianta canta lingua causa crea cambia serra leva trama sola fascia gomma viola toglie lana danza lava scala molla denuncia rovina corsa stretta presa raccolta camminata chiamata raccomandata posta faccia voglia cotta completa');
  both('p', 'sei lavori studi abiti dai vestiti conti documenti pesi colleghi giri passi parti porti candidati segnali rifiuti ordini viaggi negozi termini costi saluti motivi disegni sogni prodotti telefoni suoni giochi freni auguri tagli carichi disturbi trasporti stati controlli fermi immagini dubbi migliori leggi vivi aspetti arrivi posti piedi corsi vicini balli canti incontri inviti aiuti ricordi interessi compiti risparmi biglietti risultati occupati annoiati preoccupati preparati presentati seduti consigli salti regali baci sbagli turni fatti ascolti cambi mesi amici amici libri punti attimi pasti guanti tempi minuti medici crediti dati detti acquisti pagamenti trattamenti provi amici voti piatti sali assaggi abbracci tiri tocchi fiori bagni guasti ragazzi pregi prezzi scritti fumi sconti rimborsi mostri metri strumenti documenti ospiti chiodi miei tuoi suoi legali reparti orari disegni');
  both('q', 'bolle fermate alzate pulite telefonate entrate tirate uscite partite risposte spese porte patate date rate estate offerte promesse scelte salite ferite serate giornate scarpe vendite visite bollette scritte strette');
  both('n', 'presto verso attraverso entro sotto prego sete');
  const NOUN_FIRST = set('volta presto bisogno collega documento negozio sistema documenti colleghi termini migliori posto auguri verso attraverso entro patate estate serate giornate parte porta letto riso mostro conti colloquio segnali sete danno mente dai fine cena pranzo turno piacere permesso immagini calma vestiti date rate cassa prego candidato candidati interessato preferito peso fermate sveglia');
  /* These look like a verb form but are another word: tired, homework, at once ... */
  const NEVER = set('subito subiti stanco stanca stanche secco secca pari stesse stessi aprile informale stalla piante compiti data animale segnale normale finale speciale generale ospedale personale legale capitale centrale locale totale tale quale quali postale sociale natale canale giornale morale stivale reale ideale uguale sala salata salati malato malata date serie sera ora');
  const ONLY_AFTER_PERSON = set('volta verso attraverso entro presto bisogno');
  const START = set('scusa scusi guarda guardi aspetta aspetti senti senta ascolta ascolti ricordo prova lascia sveglia');
  const NOT_AFTER_NOUN = set('completa pratica secca');
  const AGO = set('anni anno mesi mese giorni giorno ore ora minuti minuto settimane settimana tempo poco secoli secondi');
  const ENGLISH = /\b(the|with|of|is|are|my|your|to|and|you|from|for|at|on|have|this|it|not|she|he|we|they|describe|ask|make|present|book|about|words?|table|plural)\b/i;
  let INDEX = null, ALL = null;
  const cut = word => word.normalize('NFC').toLowerCase().replace(/['`´]/g, '’');
  const kinds = {};
  function build() {
    INDEX = new Map(); ALL = new Map(); const extra = [];
    for (const row of MORE.split(';')) { const [it, en, aux, shape] = row.split(':'), base = baseOf(it); if (!VERBS.some(v => v.it === it)) extra.push({it, en}); if (!VERBS.some(v => baseOf(v.it) === base)) { if (aux === 'E' && !it.endsWith('si')) ESSERE_VERBS.add(base); if (shape === 'isc') ISC_VERBS.add(base); else if (SHAPE[base]) IRREG[base] = SHAPE[base]; else if (shape && !IRREG[base]) IRREG[base] = ['', shape]; } }
    const FIRST = 'essere avere fare andare stare dare dire venire potere volere dovere sapere vedere'.split(' '), rank = v => { const i = FIRST.indexOf(v.it); return i < 0 ? v.it.endsWith('si') ? 99 : 50 : i; };
    const add = (word, entry) => { if (!word) return; const w = cut(word); if (!INDEX.has(w)) INDEX.set(w, []); const list = INDEX.get(w); if (!list.some(x => x.v === entry.v && x.t === entry.t && x.p === entry.p)) list.push(entry); };
    const last = text => text.split(' ').pop();
    for (const verb of [...VERBS, ...extra].sort((a, b) => rank(a) - rank(b))) {
      const v = verb.it, base = baseOf(v); if (!/(are|ere|ire|rre)$/.test(base) || /\s/.test(v)) continue; ALL.set(v, verb);
      add(v, {v, t: 'inf'}); const io = last(conj(v, 0, 0)), imperf = last(conj(v, 3, 0));
      for (const t of [0, 2, 3, 4]) for (let p = 0; p < 6; p++) add(last(conj(v, t, p)), {v, t, p});
      add(last(conj(v, 5, 0)), {v, t: 'ger'});
      const pp = (IRREG[base] || [])[1] || last(conj(v, 1, 0)); for (const end of /o$/.test(pp) ? ['o', 'a', 'i', 'e'] : ['']) add(end ? pp.slice(0, -1) + end : pp, {v, t: 'pp'});
      const odd = {essere: 'si', avere: 'abbi', stare: 'sti', dare: 'di', sapere: 'sappi', dovere: 'debb'}[base], noi = last(conj(v, 0, 3)).replace(/iamo$/, '');
      const cong = odd ? ['a', 'a', 'a', 'amo', 'ate', 'ano'].map(end => odd + end) : /are$/.test(base) && !['fare', 'andare', 'rifare'].includes(base) ? ['i', 'i', 'i', 'iamo', 'iate', 'ino'].map(end => noi + end) : [io.slice(0, -1) + 'a', io.slice(0, -1) + 'a', io.slice(0, -1) + 'a', noi + 'iamo', noi + 'iate', io.slice(0, -1) + 'ano'];
      cong.forEach((word, p) => add(word, {v, t: 'cong', p}));
      const stem = {essere: 'fo', stare: 'ste', dare: 'de'}[base] || imperf.slice(0, -2); ['ssi', 'ssi', 'sse', 'ssimo', 'ste', 'ssero'].forEach((end, p) => add(stem + end, {v, t: 'congi', p}));
    }
    for (const [word, [v, p]] of Object.entries(REMOTE)) add(word, {v, t: 'rem', p});
    for (const [word, to] of Object.entries(SHORT)) add(word, typeof to === 'string' ? {v: to, t: 'inf'} : {v: to[0], t: to[1], p: to[2]});
  }
  const CLIT = /(?:me|te|se|ce|ve|glie)(?:lo|la|li|le|ne)$|(?:mi|ti|si|ci|vi|lo|la|li|le|ne|gli)$/;
  /* aiutarla, dirmelo, siediti, dammi: the verb with small pronouns on its end */
  function joined(w) {
    const hit = w.match(CLIT); if (!hit || w.length < 5) return null;
    for (const tail of [hit[0], hit[0].slice(-2)]) {
      const stem = w.slice(0, -tail.length), self = {mi: 0, ti: 1, si: 2, ci: 3, vi: 4}[tail]; let found = null;
      const near = (list, test) => (list || []).filter(test);
      if (/r$/.test(stem)) found = near(INDEX.get(stem + 'e'), x => x.t === 'inf')[0] || near(INDEX.get(stem + 're'), x => x.t === 'inf')[0];
      else if (/ndo$/.test(stem)) found = near(INDEX.get(stem), x => x.t === 'ger')[0];
      else {
        const doubled = /^(da|di|fa|sta|va)([mlcnt])$/.exec(stem); if (doubled && tail[0] === doubled[2]) found = {v: {da: 'dare', di: 'dire', fa: 'fare', sta: 'stare', va: 'andare'}[doubled[1]], t: 'imp', p: 1};
        else { const hits = near(INDEX.get(stem), x => x.t === 0 && (x.p === 3 || x.p === 4 || x.p === (/are$/.test(baseOf(x.v)) ? 2 : 1))); if (hits[0]) found = {v: hits[0].v, t: 'imp', p: hits[0].p === 2 ? 1 : hits[0].p}; }
      }
      if (found?.t === 'imp' && /a(le|li)$/.test(w) && !/^(cont|lasci|port|lav|chiam|guard|tagli|innaffi|butt|us|mand|prov|compr|pag|pres|control)a(le|li)$/.test(w)) return null;
      if (found) { const own = baseOf(found.v).slice(0, -1) + 'si'; return {...found, v: (found.t === 'imp' && (found.p === 1 && self === 1 || found.p === 4 && self === 4 || found.p === 3 && self === 3) || tail === 'si') && ALL.has(own) ? own : found.v, tail, stem}; }
    }
    return null;
  }
  const isOne = w => /^[a-zà-öø-ÿ]+’?$/.test(w);
  function tag(text) {
    if (!INDEX) build();
    const T = []; text.replace(/[^()·=—\n.→|“”"?!]+/g, part => ENGLISH.test(part) ? ' '.repeat(part.length) : part).replace(/[A-Za-zÀ-ÖØ-öø-ÿ]+['’]?/g, (raw, s) => { let w = cut(raw); if (/’$/.test(w) && !MERGED[w] && !SHORT[w] && !PRON.has(w) && !['l’', 'un’', 'd’', 'quest’', 'quell’', 'dov’', 'com’', 'cos’', 'po’', 'anch’', 'sant’', 'bell’', 'buon’', 'tutt’', 'mezz’', 'quand’', 'nient’', 'senz’', 'gliel’'].includes(w)) { w = w.slice(0, -1); raw = raw.slice(0, -1); } T.push({s, e: s + raw.length, raw, w, i: T.length}); return raw; });
    const between = (a, b) => a && b ? text.slice(a.e, b.s) : '.', breaks = (a, b) => /[.!?;:,…—–()“”"=·|/\n\d→]/.test(between(a, b));
    for (const t of T) { t.before = breaks(T[t.i - 1], t) ? null : T[t.i - 1]; t.after = breaks(t, T[t.i + 1]) ? null : T[t.i + 1]; }
    const list = t => t ? INDEX.get(t.w) || [] : [], finite = x => typeof x.t === 'number' || ['cong', 'congi', 'rem', 'imp'].includes(x.t);
    const help = t => t?.verb?.[0]?.tail && [HELP_A, HELP_E].includes(t.verb[0].v) ? t.verb[0] : list(t).filter(x => (x.v === HELP_E || x.v === HELP_A) && (finite(x) || x.t === 'inf' || x.t === 'ger' || x.t === 'pp'))[0];
    /* 1. Is a word with two lives a verb here? */
    for (const t of T) {
      if (NEVER.has(t.w) || MERGED[t.w] && t.w !== 'dai') continue; const all = list(t); if (!all.length) { const j = joined(t.w); if (j && !/^(quelle|quella|quelli|quello|delle|nelle|sulle|dalle|alle|stelle|mele|sale|parole|scuola|anche|bella|balle|molti|tutti|gli|figli|famiglia|moglie|foglie|gatti|avanti|contanti|davanti|studenti|clienti|incidenti|dottori|vicini|calci|amici|medici|facile|difficile|possibile|gentile|simile|utile|animali)$/.test(t.w)) t.verb = [j]; continue; }
      const prev = t.before, next = t.after, p = prev?.w, kind = BOTH[t.w], fin = all.filter(finite), first = !prev, cap = /^[A-ZÀ-Ý]/.test(t.raw) && prev && t.w !== 'è';
      if (t.w === 'fa' && AGO.has(p) && !(p === 'tempo' && prev.before?.w === 'che')) continue; if (t.w === 'studio' && ['dentistico', 'medico', 'legale'].includes(next?.w)) continue; if (t.w === 'sto' && /[’']/.test(text[t.s - 1] || '')) continue;
      const sure = ['è', 'era', 'erano', 'ha', 'hanno', 'sono', 'siamo', 'siete', 'c’è'].includes(t.w) || p === 'dopo' && fin.length && !kind;
      const prepBefore = !(sure && OTHER_PREP.has(p)) && p && (BASE_PREP.has(p) || MERGED[p] || OTHER_PREP.has(p));
      if (SURE_ART.has(t.w) || t.w === 'lei' || t.w === 'io') continue;
      if (all[0].t === 'inf') { if (SURE_ART.has(p) || ['al', 'del', 'dal', 'nel', 'sul', 'questo', 'mio', 'tuo', 'con'].includes(p) || t.w === 'piacere' && (first || ['che', 'per', 'molto', 'fa', 'fanno', 'mio', 'suo'].includes(p)) && next?.w !== 'a') continue; t.verb = all; continue; }
      if (all[0].t === 'ger') { t.verb = all.filter(x => x.t === 'ger'); continue; }
      /* past participle with its helper: ho già mangiato, sono andati */
      const parts = all.filter(x => x.t === 'pp');
      if (parts.length) {
        let k = prev, steps = 0; while (k && SKIP.has(k.w) && steps++ < 4) k = k.before; let h = k && k.w !== t.w && !k.noun ? help(k) : null; if (h && h.t === 'pp') h = k.verb ? h : null;
        if (h && k.verb && !(kind && kind !== 'p' && kind !== 'q' && h.v === HELP_A && ['bisogno'].includes(t.w))) {
          let main = parts; let top = k, extra = h; if (h.t === 'pp') { let q = k.before; while (q && SKIP.has(q.w)) q = q.before; if (help(q) && q?.verb) { top = q; extra = help(q); } }
          if (t.w === 'stato' || t.w === 'stata' || t.w === 'stati' || t.w === 'state') { if (help(k)?.v === HELP_A) continue; }
          t.verb = main; t.help = top; t.mid = top !== k ? k : null; continue;
        }
      }
      if (cap && !prepBefore && kind && !fin.length) continue;
      if (prepBefore || SURE_ART.has(p)) { continue; }
      if (t.w === 'dai' && prev) continue; if (['stato', 'fatto', 'dati', 'fatti', 'stati'].includes(t.w) && !fin.length) continue;
      if (t.w === 'sei' && (/^(euro|ore|anni|mesi|giorni|minuti|persone|uova|settimane|chili|e|mattina|sere|metri|bicchieri)$/.test(next?.w || '') && next.w !== 'e' || ['le', 'ore', 'numero', 'sono', 'ho', 'ha', 'abbiamo', 'circa', 'siamo', 'siete', 'quasi'].includes(p))) continue;
      if (t.w === 'sera' || t.w === 'ora') continue;
      if (t.w === 'ai' || MERGED[t.w] && t.w !== 'dai' && t.w !== 'sulle') continue;
      const its = p === 'loro' && prev.before && (SURE_ART.has(prev.before.w) || MAYBE_ART.has(prev.before.w) || MERGED[prev.before.w]);
      if (its && kind) continue; const subj = its ? undefined : SUBJECT[p], clit = CLITIC[p] !== undefined || p === 'ne' || p === 'n’' || /^gliel|^glie|^(me|te|ce|ve|se)$/.test(p || '') && p !== 'se';
      const past = !fin.length;
      if (ONLY_AFTER_PERSON.has(t.w) && !(subj !== undefined || clit || MAYBE_ART.has(p) && p === 'le' && t.w === 'presto')) continue;
      if (past && (MAYBE_ART.has(p) || p === 'un’')) continue; if (['prima', 'secondo', 'molto', 'solito'].includes(p) && prev.before && (MAYBE_ART.has(prev.before.w) || SURE_ART.has(prev.before.w) || MERGED[prev.before.w]) && (kind || past)) continue;
      if (first && kind && START.has(t.w)) { t.verb = fin; continue; }
      if (first && t.i && /,/.test(between(T[t.i - 1], t)) && ['e', 'o'].includes(next?.w) && kind) continue;
      if (!kind) { if (past) { if (POINT.has(p) && !['che', 'questo', 'questa', 'quello', 'quella', 'molto', 'poco', 'tanto', 'troppo', 'prima'].includes(p) || OWNER.has(p)) continue; } if (cap && !fin.some(x => x.t === 0) ) continue; t.verb = all; continue; }
      if (subj !== undefined && fin.length || clit && fin.length || p === 'non' && fin.length) { t.verb = fin; continue; }
      if (past) { if (first && next && (BASE_PREP.has(next.w) || MERGED[next.w]) && !['f', 'q'].includes(kind) && !NOUN_FIRST.has(t.w)) t.verb = parts; continue; }
      if (POINT.has(p) && !['che', 'prima', 'secondo', 'molto', 'tanto', 'poco', 'quanto', 'troppo', 'quale'].includes(p) || OWNER.has(p) || p === 'nessuno' ) { if (/^(questo|questa|quello|quella|nessuno|tutto)$/.test(p) && ['costa', 'dura', 'fa', 'mostra', 'cambia'].includes(t.w)) t.verb = fin; continue; }
      if (['molto', 'tanto', 'poco', 'quanto', 'troppo', 'quale'].includes(p)) { if (p === 'quanto' && fin.some(x => x.p !== 0) || ['costa', 'dura', 'costi'].includes(t.w)) t.verb = fin; continue; }
      if (MAYBE_ART.has(p)) {
        const verbish = p === 'la' ? kind !== 'f' : p === 'lo' ? /[aei]$/.test(t.w) : p === 'li' ? true : p === 'le' ? kind !== 'q' && kind !== 'f' || kind === 'f' : p === 'gli' ? kind !== 'p' : p === 'l’' ? false : false;
        if (verbish) t.verb = fin; continue;
      }
      if (first) { if (next && !NOUN_FIRST.has(t.w)) t.verb = fin; else if (!next && T.length === 1 && 0) t.verb = fin; continue; }
      if (prev.verb && !['che', 'e', 'o', 'ma'].includes(p)) { continue; }
      if (ADVERB.has(p)) { if (p === 'ora' && kind === 'm' && 0) continue; if (NOUN_FIRST.has(t.w) && ['e', 'o', 'ed', 'solo', 'che', 'più'].includes(p) && !(['dai'].includes(t.w))) { if (!(['parte', 'porta'].includes(t.w) && ['che', 'e'].includes(p))) continue; } if (['e', 'o', 'ed'].includes(p) && kind !== 'x' && !(next && (SURE_ART.has(next.w) || MAYBE_ART.has(next.w) || BASE_PREP.has(next.w) || MERGED[next.w] || ADVERB.has(next.w) || POINT.has(next.w) || /mente$|^lontano$/.test(next.w)))) continue; if (p === 'che' && !prev.before && !['fa', 'fai', 'dice'].includes(t.w) && !/^(costa|cerca|lavori|studi|aspetti|leggi|porti|suoni|canti|ordini)$/.test(t.w)) continue; t.verb = fin; continue; }
      /* after a noun or a name: only he/she/it/they */
      let seen = false; for (let k = prev; k; k = k.before) if (k.verb && !k.help && k.verb.some(finite)) seen = true;
      if (NOT_AFTER_NOUN.has(t.w)) continue; if (!seen && fin.some(x => (x.p === 2 || x.p === 5) && x.t !== 'cong') && !NOUN_FIRST.has(t.w) || !seen && ['parte', 'porta', 'sveglia'].includes(t.w) && (next || /^\s*\?/.test(text.slice(t.e)))) t.verb = fin.filter(x => x.p === 2 || x.p === 5 || x.t !== 0);
    }
    for (const t of T) if (t.verb && !t.verb.length) t.verb = null;
    /* 2. The small words, and the person each verb speaks about */
    const out = [];
    for (const t of T) {
      const next = t.after, w = t.w;
      if (t.verb) {
        let v = t.verb, before = (t.help || t).before, who; while (before && (SKIP.has(before.w) || CLITIC[before.w] !== undefined || MAYBE_ART.has(before.w) || ['ne', 'me', 'te', 'ce', 've'].includes(before.w)) && before.i > t.i - 6) { if (CLITIC[before.w] !== undefined && who === undefined) { who = CLITIC[before.w]; t.cl = before.raw; } before = before.before; }
        const subj = before ? SUBJECT[before.w] : undefined, person = x => t.help ? (list(t.help).find(h => finite(h)) || {}).p : x.p;
        const persons = t.help ? list(t.help).filter(h => typeof h.t === 'number' || h.t === 'cong' || h.t === 'congi').map(h => h.p) : null;
        const good = (x, q) => persons ? persons.includes(q) : x.p === q;
        const scored = v.map((x, i) => { const own = x.v.endsWith('si'); let n = -i * .01; const match = who !== undefined && (good(x, who) || who === 2 && good(x, 5)); n += own ? match ? 5 : -5 : match && ALL.has(baseOf(x.v).slice(0, -1) + 'si') ? -1 : 0; if (subj !== undefined && x.p === subj) n += 3; if (t.help) n += x.t === 'pp' ? 4 : -4; else if (x.t === 'pp') n -= 1; if (typeof x.t !== 'number') n -= .3; if (x.t === 'cong' && /^(che|benché|affinché|sebbene|se)$/.test(before?.w || '')) n += .2; return [n, x]; }).sort((a, b) => b[0] - a[0]);
        const best = scored[0][1], same = v.filter(x => x.v === best.v && x.t === best.t && x.p !== undefined && (subj === undefined || x.p === subj || !v.some(y => y.p === subj))).map(x => x.p);
        const o = {s: t.s, e: t.e, k: 'verb', w: t.raw, v: best.v, t: best.t, p: best.p, all: [...new Set(same)], tail: best.tail, i: t.i};
        if (t.help) { const h = help(t.help); o.help = t.help.i; o.helpWord = t.help.raw; o.aux = h.v; o.ht = h.t; const hs = list(t.help).filter(x => x.v === h.v && x.t === h.t && x.p !== undefined).map(x => x.p); o.all = subj !== undefined && hs.includes(subj) ? [subj] : [...new Set(hs)]; o.passive = !best.v.endsWith('si') && h.v === HELP_E && !ESSERE_VERBS.has(baseOf(best.v)); o.t = h.t === 0 ? 1 : h.t === 3 ? 6 : h.t === 2 ? 7 : h.t === 'inf' ? 'pastinf' : h.t === 4 ? 'wouldhave' : h.t === 'cong' ? 'congp' : h.t === 'congi' ? 'congt' : 1; if (best.v.endsWith('si')) o.self = true; }
        else if (best.t === 'ger') { let k = t.before; while (k && SKIP.has(k.w)) k = k.before; const h = list(k).find(x => x.v === 'stare' && finite(x)); if (h && k.verb) { o.help = k.i; o.helpWord = k.raw; o.aux = 'stare'; o.all = [h.p]; o.t = h.t === 0 ? 5 : 'wasdoing'; } }
        if (best.v.endsWith('si') && who !== undefined && !best.tail) { o.cl = t.cl; const fit = (o.all || []).filter(q => q === who || who === 2 && q === 5); if (fit.length) o.all = fit; }
        out.push(o); continue;
      }
      if (MERGED[w] && !(w === 'dai' && (!next || !t.before && t.after && !/^[a-zà-ÿ]/.test(next.raw)))) { out.push({s: t.s, e: t.e, k: 'prep', w: t.raw, base: MERGED[w][0], art: MERGED[w][1]}); continue; }
      if (BASE_PREP.has(w)) { if (w === 'a' && T.length === 1) continue; out.push({s: t.s, e: t.e, k: 'prep', w: t.raw, base: w === 'ad' ? 'a' : w === 'd’' ? 'di' : w === 'fra' ? 'tra' : w}); continue; }
      if (SURE_ART.has(w)) { out.push({s: t.s, e: t.e, k: 'art', w: t.raw}); continue; }
      if (MAYBE_ART.has(w)) { const nv = next?.verb && !(next.verb[0].t === 'inf' && 0) && (next.verb.some(finite)); out.push({s: t.s, e: t.e, k: nv || /^(ce|ve|me|te|se|glie)$/.test(t.before?.w || '') || w === 'li' || w === 'la' && 0 ? 'pron' : 'art', w: t.raw}); continue; }
      if (PRON.has(w) || w === 'loro') { if (w === 'loro' && t.before && (SURE_ART.has(t.before.w) || MAYBE_ART.has(t.before.w) || MERGED[t.before.w])) { out.push({s: t.s, e: t.e, k: 'pron', w: t.raw, own: true}); continue; } if (w === 'ne' && 0) continue; out.push({s: t.s, e: t.e, k: 'pron', w: t.raw}); continue; }
      if (OWNER.has(w)) { out.push({s: t.s, e: t.e, k: 'pron', w: t.raw, own: true}); }
    }
    /* the helper verb belongs to its main verb */
    const at = new Map(out.filter(o => o.k === 'verb').map(o => [o.i, o])); for (const o of at.values()) if (o.help !== undefined) { const h = at.get(o.help); if (h) h.main = o; if (o.t !== 5) { const m = T[o.i].mid; if (m && at.get(m.i)) at.get(m.i).main = o; } }
    return out;
  }
  window.wordKit = {tag, verb: it => { if (!INDEX) build(); return ALL.get(it); }, has: word => { if (!INDEX) build(); return INDEX.has(cut(word)); }, MERGED, BASE_PREP, SURE_ART, MAYBE_ART, PRON, OWNER};
})();
