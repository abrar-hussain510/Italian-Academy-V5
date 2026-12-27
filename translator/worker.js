'use strict';
/* Translates inside the phone. Engine: bergamot-translator (Mozilla Public License 2.0). Models: Mozilla Firefox Translations, English <-> Italian (MPL 2.0).
   The files are kept in their own cache, so they are downloaded once and work without internet. */
var Module = {};
const STORE = 'italian-academy-translator-1:' + new URL('../', self.location).pathname, here = path => new URL(path, self.location).href, models = new Map();
const MAP = {int8_prepare_a: 'int8PrepareAFallback', int8_prepare_b: 'int8PrepareBFallback', int8_prepare_b_from_transposed: 'int8PrepareBFromTransposedFallback', int8_prepare_b_from_quantized_transposed: 'int8PrepareBFromQuantizedTransposedFallback', int8_prepare_bias: 'int8PrepareBiasFallback', int8_multiply_and_add_bias: 'int8MultiplyAndAddBiasFallback', int8_select_columns_of_b: 'int8SelectColumnsOfBFallback'};
let engine = null, service = null, queue = Promise.resolve();

/* One file: from the store, or from the internet and then into the store, but only when it is complete. */
async function file(path, size, report) {
  const store = await caches.open(STORE).catch(() => null), url = here(path), kept = store && await store.match(url);
  if (kept) { const b = await kept.arrayBuffer(); if (!size || b.byteLength === size) { report?.(b.byteLength); return b; } await store.delete(url); }
  const r = await fetch(url, {cache: 'no-store'}); if (!r.ok) throw new Error('download ' + r.status);
  let b; if (r.body?.getReader) { const reader = r.body.getReader(), parts = []; for (;;) { const {done, value} = await reader.read(); if (done) break; parts.push(value); report?.(value.length); } b = await new Blob(parts).arrayBuffer(); } else { b = await r.arrayBuffer(); report?.(b.byteLength); }
  if (size && b.byteLength !== size) throw new Error('download incomplete');
  if (store) await store.put(url, new Response(b.slice(0), {headers: {'Content-Type': 'application/octet-stream', 'Content-Length': String(b.byteLength)}})).catch(() => {});
  return b;
}
const PARTS = Object.fromEntries([['en-it', 'enit'], ['it-en', 'iten']].map(([p, k]) => [p, [`vocab.${k}.spm`, ...[1, 2, 3, 4].map(n => `model.${k}.intgemm.alphas.bin.${n}`)]]));
const WASM = 5174294, SIZES = {'en-it': 32374511, 'it-en': 32374511};
function start(report) {
  return engine ||= (async () => {
    const wasm = await file('bergamot-translator-worker.wasm', WASM, report);
    await new Promise((done, fail) => {
      Object.assign(Module, {instantiateWasm: (info, accept) => { WebAssembly.instantiate(wasm, {...info, wasm_gemm: Object.fromEntries(Object.entries(MAP).map(([k, v]) => [k, (...a) => Module.asm[v](...a)]))}).then(({instance}) => accept(instance)).catch(fail); return {}; }, onRuntimeInitialized: done, onAbort: fail});
      self.Module = Module; try { importScripts('bergamot-translator-worker.js'); } catch (e) { fail(e); }
    });
    service = new Module.BlockingService({cacheSize: 0});
  })().catch(e => { engine = null; throw e; });
}
const memory = (buffer, align) => { const m = new Module.AlignedMemory(buffer.byteLength, align); m.getByteArrayView().set(new Int8Array(buffer)); return m; };
async function model(pair, report) {
  if (models.has(pair)) return models.get(pair);
  const list = JSON.parse(new TextDecoder().decode(await file(pair + '/manifest.json')));
  const join = async kind => { const f = list.files[kind], all = new Uint8Array(f.size); let at = 0; for (const p of f.parts) { const b = await file(pair + '/' + p.path, p.size, report); all.set(new Uint8Array(b), at); at += b.byteLength; } return all.buffer; };
  const weights = memory(await join('model'), 256), /* No word shortlist: with it the model may not choose common words such as “casa”, and builds wrong ones. */ lex = new Module.AlignedMemory(0, 64), vocabs = new Module.AlignedMemoryList(); vocabs.push_back(memory(await join('vocab'), 64));
  /* One direction in memory at a time: a phone has little of it. */
  models.forEach(m => m.delete()); models.clear();
  const m = new Module.TranslationModel(['beam-size: 1', 'normalize: 1.0', 'word-penalty: 0', 'cpu-threads: 0', 'gemm-precision: ' + list.gemmPrecision, 'skip-cost: true', 'alignment: soft', 'quiet: true', 'quiet-translation: true', 'max-length-break: 128', 'mini-batch-words: 1024', 'workspace: 128', 'max-length-factor: 2.0', ''].join('\n'), weights, lex, vocabs, null);
  models.set(pair, m); return m;
}
function translate(m, text) {
  const input = new Module.VectorString(), options = new Module.VectorResponseOptions(); input.push_back(text); options.push_back({alignment: false, html: false, qualityScores: false});
  const out = service.translate(m, input, options), first = out.get(0), good = first.getTranslatedText(); first.delete?.(); out.delete(); input.delete(); options.delete(); return good;
}
self.onmessage = ({data}) => { queue = queue.then(async () => {
  const {id, pair, text, job} = data;
  try {
    if (job === 'have') { const store = await caches.open(STORE), keys = new Set((await store.keys()).map(r => r.url)), full = p => ['manifest.json', ...PARTS[p]].every(f => keys.has(here(p + '/' + f))), wasm = keys.has(here('bergamot-translator-worker.wasm')); return postMessage({id, have: Object.keys(PARTS).filter(p => wasm && full(p))}); }
    let got = 0, last = 0; const all = WASM + SIZES[pair], report = n => { got += n; const now = Math.min(99, Math.round(got / all * 100)); if (now !== last) { last = now; postMessage({id, percent: now}); } };
    if (job === 'save') { await file('bergamot-translator-worker.wasm', WASM, report); const list = JSON.parse(new TextDecoder().decode(await file(pair + '/manifest.json'))); for (const f of Object.values(list.files)) for (const p of f.parts) await file(pair + '/' + p.path, p.size, report); return postMessage({id, saved: true}); }
    await start(report); const m = await model(pair, report);
    postMessage({id, text: text.split('\n').map(line => line.trim() ? translate(m, line) : '').join('\n')});
  } catch (e) { postMessage({id, error: String(e?.message || e)}); }
}); };
