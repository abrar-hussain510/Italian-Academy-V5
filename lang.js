'use strict';

/* Second learning language. English is the app itself: when it is chosen, nothing here touches the screens.
   With Urdu, words and sentences are replaced in the data before the pages are built, and buttons and titles on the finished page. */
const LANG = state.lang === 'ur' ? 'ur' : 'en';
if (LANG === 'ur') {
  document.documentElement.classList.add('ur');
  for (const file of ['words-1', 'words-2', 'native', 'prepositions', 'ui']) document.write(`<script src="./ur/${file}.js"><\/script>`);
}
const urLines = text => text.trim().split('\n').map(line => line.trim()).filter(Boolean);
/* Called by wordBook before it builds a page. */
window.urBook = function (book) {
  if (LANG !== 'ur') return;
  const text = (window.UR_WORDS || []).join('\n').split('\n@').map(part => part.replace(/^@/, '')).find(part => part.trim().startsWith(book.scope + '|'));
  if (!text) return;
  const rows = urLines(text), [, title, quizTitle] = rows.shift().split('|');
  book.title = title; book.quizTitle = quizTitle;
  let part = -1, group = -1, row = 0;
  for (const line of rows) {
    if (line.startsWith('= ')) { const [name, short, note] = line.slice(2).split('|'); part += 1; group = -1; Object.assign(book.parts[part], {title: name, note}); if (book.parts[part].short) book.parts[part].short = short || name; }
    else if (line.startsWith('# ')) { group += 1; row = 0; book.parts[part].groups[group].title = line.slice(2); }
    else { const item = book.parts[part].groups[group].rows[row++], [en, extra] = line.split('|'); item.english = item.en + ' ' + item.extraEn; item.en = en; if (item.extraEn) item.extraEn = extra; }
  }
};
