# Italian Academy V6 — development status

Last updated: 15 December 2026 · Milestone 3 in progress (A2 lessons and speaking practice)
Live site: https://abrar-hussain510.github.io/Italian-Academy-V5/ (serving `fd78c6e`, published 15 December 2026 with your approval: the `0de89d9` release plus the iPhone microphone fix)
Status: **in development — not complete.** Everything up to `fd78c6e` is published to `main`. New work (A2 units 116–118, the A2 final, then B1) continues on `dev/v6-milestone-1` until the next approved release.

## New interface (live since 25 December 2026; previous version is commit `8e0ce03`)

- `journey.js` and `journey.css` load last and replace the Home, Journey (course path), Practise, Grammar, verb and session screens. Lessons, exams and saved-progress fields are unchanged.
- The course is shown as a train line, one city per level: Torino, Genova, Firenze, Roma, Napoli, Palermo.
- **My mistakes** (`state.mistakes`): wrong answers from lesson quizzes, the practice quiz, and the tense, endings, helping-words and pronoun quizzes. An item returns after 1, 3 and 7 days and leaves after four right answers in a row. Final exams are not included.
- **Daily session** (`state.daily`): 5 flashcards, up to 4 mistakes (verb endings if there are none), 5 word-order sentences and 3 questions on the verb of the day.
- Fonts are stored in `fonts/` (SIL Open Font License) so they work offline. The cache is `studio-30`.
- Not tested on a real iPhone.

## Counts (from `node tools/validate.js`)

The validator reports these counts separately. A **catalogue entry** is any lesson unit in the course list. A **complete lesson** meets every item of the standard below. An **expanded** unit has a full lesson section but may still fall short of that standard.

| Level | Catalogue | Target | Complete lessons | Expanded | Lesson questions | Final exam tasks |
|---|---|---|---|---|---|---|
| A1 | 50 | 50 | 50 | 50 | 500 | 100 / 100 |
| A2 | 55 | 55 | 52 | 52 | 520 | 0 / 150 |
| B1 | 17 | 60 | 0 | 1 | 10 | 0 / 200 |
| B2 | 17 | 65 | 0 | 1 | 10 | 0 / 250 |
| C1 | 13 | 55 | 0 | 1 | 10 | 0 / 300 |
| C2 | 11 | 45 | 0 | 1 | 10 | 0 / 350 |
| **Total** | **163** | **330** | **102** | **106** | **1,060** | **100 / 1,350** |

Baseline before this milestone (verified): 125 catalogue entries, 9 expanded units, 90 lesson questions, 0 final exam tasks, 0 lessons meeting the full standard.

Still needed:
- **Catalogue:** 167 new units (B1 43, B2 48, C1 42, C2 34). A2 is now at 55 of 55.
- **Complete lessons:** 228. This means finishing A2 (units 116, 117, 118), writing the new B1–C2 units, upgrading every short unit at B1–C2, and upgrading the 4 legacy workshops listed below.
- **Lesson questions:** at least 2,240 more, to reach 3,300.
- **Final exam tasks:** 1,250 more (A2 to C2).

## What this milestone delivered

1. **Six-lesson update applied.** The update from `Italian-Academy-six-lessons-update.zip` was compared with `main` and applied unchanged: catalogue 125, IDs 119–124. It's in local commit `a30ed64`.
2. **Stable lesson IDs.**
   - New units carry an explicit `id`, starting at 125.
   - `tools/lesson-ids.json` freezes every ID and title; the validator fails if an existing ID moves or is renamed.
   - Full lessons for existing units go in `expandedLessons[id]`, so their IDs never change.
3. **Learn tab redesigned as a lesson path.** The dashboard, five tabs, academy directory and themes are unchanged.
   - Each level is a zig-zag path in units of 6, with a final-exam checkpoint at the end.
   - Each lesson runs one step at a time through 11 steps: Goals, Sounds, Words, Build sentences, Conversation, Reading, Listening, Speaking, Writing, Common mistakes, and a 10-question quiz with instant feedback.
   - Passing (8/10) marks the lesson finished and adds XP.
   - The current step is saved per lesson, and the screen keeps breadcrumbs plus previous and next links.
   - Short units open with a notice and their original content.
   - The dashboard's My progress panel gains one line: complete lessons written and lessons finished.
4. **CEFR final exam engine** (`finals.js`), separate from lesson quizzes, practice exams and Patente B.
   - It supports nine task types: multiple choice, multiple select, fill-in, translation, word order (tap to build), conjugation, error correction, writing and speaking. Reading and listening tasks use shared passages; listening transcripts appear only in the corrections.
   - Tasks are shuffled only within their skill section and topic, and tasks that share a passage stay together, so every exam covers the full bank.
   - Answers are saved after every response, and an attempt can be resumed after closing or reloading.
   - The result screen shows a score for each skill, topics below 70% with links to revision lessons, a corrections list, and exam history (the last 30 attempts).
   - **Mastery rule:** 80% overall (A1–B2) or 85% (C1–C2), at least 70% in every skill, and every speaking and writing task manually reviewed. Until then the result reads "Awaiting speaking and writing review". A submitted response never counts on its own. Draft banks below target never award mastery. Results are labelled as internal app mastery, not an official certificate.
5. **A1 content.**
   - 15 new units (125–139): café ordering, c'è and ci sono, age and birthdays, nationalities, describing people, free time, phone calls, hotel check-in, train tickets, restaurant meals, opening hours, invitations, *sapere* vs *conoscere*, classroom language, and market quantities.
   - Greetings (unit 0) upgraded to the full standard.
   - The complete A1 final exam: 100 tasks (reading 20, listening 20, vocabulary 20, grammar 30, writing 5, speaking 5).
6. **Offline fix.** `sw.js` now installs with `cache: 'reload'`. Before, a new service worker could save a stale `index.html` from the browser's HTTP cache. That reproduced in testing and would affect GitHub Pages, which tells browsers to cache files for 10 minutes. The cache name is now `studio-7` and must be bumped on every release.
7. **Validator** (`tools/validate.js`) checks:
   - counts by level
   - sequential, unique, frozen IDs
   - the complete-lesson standard
   - duplicate lesson questions
   - answer validity
   - duplicate exam prompts
   - that every exam model answer scores correct and a wrong answer scores wrong
   - grouped shuffling
   - the mastery thresholds
   - V5 → V6 progress migration and backups with the new fields
   - that every script and stylesheet is in the offline cache

## What milestone 2 delivered

- **A1 is complete: 50 of 50 lessons meet the full standard, with 500 lesson questions and the 100-task A1 final.**
- 31 short units were rewritten as full lessons in `expandedLessons` (IDs 3–19, 86–95, 111–114). Their IDs and catalogue titles are unchanged, so saved progress still points to the same lessons.
- The legacy workshops 1 and 2 were brought up to the standard. Their original 10 quiz questions were kept.
- Unit 119 was completed in `cefr-lessons.js`: a pronunciation section, 6 translated vocabulary items, a 7-line conversation, a longer reading, writing guidance and a second common mistake. Its 10 questions are unchanged.
- The two "Directions" units now differ: 94 covers asking the way, and 114 covers following step-by-step routes.
- Layout polish:
  - Breadcrumbs no longer repeat after moving between Home and Learn several times. They now read, for example, "Home › Learn › Colors".
  - Menu and back-bar labels are now English only and match the bottom tabs: "Learn" instead of "Percorso / Course", and "Home" instead of "Home & intensive plan".
  - A1 path units show a topic name, such as "Core grammar: essere, avere and the present". Other levels still show their first two lesson titles until they are completed.
- **Bug fix (apostrophes).** In three older quizzes (Articles & prepositions, the level quiz and the placement test), tapping an answer containing an apostrophe, such as *nell'* or *l'amica*, did nothing, because the apostrophe broke the button's code. A new `jsArg` helper fixes all three. Typed answers in verb drills, the course translation check and the level practice exams now also accept any apostrophe style (' ’ ‘) and a space after it ("l' amica"), as the final exams already did.
- The offline cache was bumped to `studio-7`.

## Milestone 3 (in progress; the work below was published on 15 December 2026 as `0de89d9`)

- **A2 catalogue complete:** 23 new units (IDs 140–162), from booking a doctor's appointment to phone and internet problems. Each meets the full standard.
- **A2 upgrades:** existing units 20–41, 96–100, 115 and 120 now meet the full standard. Still to do: 116, 117 and 118, then the 150-task A2 final.
- **Speaking practice in every lesson (requested by you):**
  - *Quiz:* every question has **🎤 Say the answer**. The app listens (Italian or English, chosen from the answers), matches what it heard to one answer and marks it. "The second one", "number three" and saying the whole sentence also work. If the match is unclear, it says what it heard and asks again. A text box beside it accepts the iPhone keyboard microphone as a fallback.
  - *Speaking step, part 1 (repeat after me):* up to four model sentences from the lesson, each with 🔊 and **🎤 Say it**. You get a score (percentage of words heard) and the words to practise again.
  - *Speaking step, part 2 (your own sentences):* speak or dictate your own sentences. The check runs the app's sentence coach (auxiliaries, prepositions, articles, agreement, spelling) and looks for **this lesson's own common mistakes**. It also says which of the lesson's words and verb forms you used, or suggests some if you used none.
  - *Limits, stated in the app:* the checker is rule-based and is not a teacher. Speech recognition tends to write what it expects, so it can hide small grammar slips. It is best at catching the lesson's typical errors.
- **Sentence-coach fixes:** it no longer flags correct "io sono", "io e Marco" (e = and) or a capital day or month at the start of a sentence.
- **Line endings:** some files had been committed with Windows (CRLF) line endings. All text files are back to LF.
- **English under each correction:** the Common mistakes step now shows the English meaning of every corrected sentence in small italic text. The 206 translations live in `corrections-en.js`. A lesson can also give its own as a fourth item, and `tools/validate.js` fails if a correction has no translation.
- `sw.js` cache bumped to `studio-9`.
- **Microphone fix (after the `0de89d9` release):** on iPhone the microphone stayed on after one answer and would not start again. Every 🎤 button (lesson quiz, Say it, own sentences, Coach, Talk, Voice lab) now uses one shared listener. It stops by itself 1.4 s after you stop talking (7 s if nothing is said, 20 s at most), always releases the microphone, works again on the next tap, and stops when the app goes to the background. A second tap stops it at once, and the button pulses red while listening. This was tested with a simulated iPhone recogniser that never sends "end"; it has not yet been tried on a real iPhone. `sw.js` cache is `studio-10`.

## Complete-lesson standard (`lesson-standard.js`)

A lesson counts as complete only when it has all of the following:
- 3 objectives
- an Italian and an English explanation
- a pronunciation focus with a practice line
- 6 or more vocabulary items, each with gender, plural, translation, and an example sentence with its translation
- a sentence-construction section
- verb forms
- formal and informal examples
- a conversation of 6 or more lines
- a reading passage (120+ characters) with a question and answer
- listening audio with a question and a transcript learners can reveal
- a speaking task
- a writing task with a model answer and review guidance
- 2 common mistakes with corrections
- 10 or more unique questions, each with a valid answer and an explanation

Audio uses the device's Italian voice (`speechSynthesis`).

## Known issues and decisions

- **Legacy workshops below the standard:** 121, 122, 123 and 124 (one each at B1–C2; 120 is done). They work in the new lesson screen, which tells learners what is still missing. Each needs a pronunciation section, 6 vocabulary items with translated examples, a 6-line conversation, writing guidance and a second common mistake.
- **Overlapping topics (IDs kept):**
  - "Directions" appears twice (94 and 114). Both are now full lessons with different content: 94 covers asking the way, and 114 covers following a route. The validator still prints a duplicate-title warning, because catalogue titles are frozen.
  - "Frequency" (34) and "Frequency and time" (116) overlap. When they are expanded, 34 should cover adverbs of frequency and 116 time expressions such as *da*, *fa* and *tra*.
- **Releases:** bump `CACHE` in `sw.js` every time any file changes. Otherwise installed Home Screen apps keep the old files.
- **Speaking:** lessons now listen to answers and check own sentences with rules (see milestone 3). Final-exam speaking tasks are still reviewed by a person with the rubric. On iPhone, Safari supports voice input; inside the Home Screen app it may not, in which case the app points to the keyboard microphone.
- **The 30-day B2 challenge** keeps its targets (A1 50 / A2 55 / B1 60 / B2 65 = 230) and will use the expanded curriculum automatically as units are added.

## Testing record

| Check | How | Result |
|---|---|---|
| Counts, IDs, standard, duplicates, answer keys, scoring, shuffling, migration, offline list | `node tools/validate.js` | Pass |
| Path and lesson flow at 390 × 844 (light and dark) and desktop width | Browser automation (desktop app's browser pane, emulated phone) | Pass. Fixed horizontal overflow of path nodes. |
| Lesson quiz: steps, scoring, finish, XP, path tick, dashboard line | Browser automation | Pass |
| Final exam: start, autosave, reload, resume at task 6, submit, pending review, rubric review, mastery, 3 corrections | Browser automation | Pass |
| Mastery blocked by one skill under 70% (80% overall, 0% listening) | Browser automation | Pass |
| Revision link from result opens lesson; Back returns to result | Browser automation | Pass, after fixing double history entry |
| Offline: server stopped, app reloads from service worker with lessons, exam bank and styles | Browser automation | Pass |
| Global search finds new lessons | Browser automation | Pass |
| Milestone 2: all 50 A1 lessons meet the standard; 14 sampled lessons (1, 2, 3, 7, 11, 19, 86, 92, 93, 95, 112, 113, 114, 119) step through all 11 screens with no missing or undefined text; quiz feedback; dashboard shows "50 of 330 full lessons written"; no console errors | `node tools/validate.js` plus browser automation | Pass |
| Live site after release: 140 units, 50 complete A1 lessons, 100-task A1 final, all 31 offline files return 200 | Browser automation against GitHub Pages | Pass. The desktop browser pane refused to register the offline service worker on github.io ("unknown error fetching the script"), although the same `sw.js` is valid, is served as JavaScript and registers locally. Offline mode on the live site needs checking on iPhone. |
| Speaking (milestone 3): answer matching (Italian and English answers, ordinal words, whole sentences, unclear input), language detection on all 1,060 questions, own-sentence checks with lesson mistakes, coach false-positive fixes, repeat scoring, layout at 375 px, no console errors | Browser automation with simulated transcripts | Pass. **The microphone itself was not tested:** the desktop browser pane has no microphone. Please try 🎤 on your iPhone in Safari and in the Home Screen app. |
| Live site after the `0de89d9` release: 163 units (A2 55), speaking buttons in the quiz and Speaking step, English under corrections, coach fix, all 32 offline files return 200 | Browser automation against GitHub Pages | Pass. The desktop browser pane again refused to register the service worker on github.io (same as the previous release). |
| Live site after the `fd78c6e` microphone fix: three quiz answers in a row by voice with a simulated iPhone recogniser, mic released each time, all 32 offline files return 200 | Browser automation against GitHub Pages | Pass. The real iPhone microphone is still untested. |
| Real iPhone Safari and Home Screen app | **Not tested yet.** No iPhone is available to this session. | Pending: please test |

## Next milestones

2. ~~A1: 50 of 50 complete lessons.~~ Done in milestone 2.
3. A2: ~~23 new units~~ done; upgrades done except 116, 117, 118; then the 150-task A2 final.
4. B1, then B2, C1 and C2, each with its own final exam bank.
5. Final cross-level checks and a real-iPhone test round before calling the app complete.
