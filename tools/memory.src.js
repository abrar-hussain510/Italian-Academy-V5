/* When a word comes back: FSRS, the open source memory model used by Anki (ts-fsrs, MIT licence, github.com/open-spaced-repetition/ts-fsrs).
   Words you find easy wait longer, words you forget come back sooner. Old records keep their place. */
import {createEmptyCard, fsrs, Rating, State} from 'ts-fsrs';
const DAY = 864e5, plan = fsrs({request_retention: .92, maximum_interval: 180, enable_fuzz: true, enable_short_term: false});
window.memoryNext = (old, right, days = Number(old?.interval) || 0, now = Date.now()) => {
  let card = createEmptyCard(new Date(now));
  if (old && Number(old.s) > 0 && Number(old.last) > 0) card = {...card, stability: +old.s, difficulty: +old.d || 5, last_review: new Date(Math.min(now, +old.last)), reps: +old.n || 1, lapses: +old.f || 0, state: State.Review, scheduled_days: +old.interval || 1};
  else if (days > 0) card = {...card, stability: days, difficulty: 5, last_review: new Date(Math.min(now, (+old.due || now) - days * DAY)), reps: 1, state: State.Review, scheduled_days: days};
  const next = plan.next(card, new Date(now), right ? Rating.Good : Rating.Again).card, round = v => Math.round(v * 1000) / 1000;
  return {interval: right ? Math.max(1, next.scheduled_days) : 0, s: round(next.stability), d: round(next.difficulty), last: now, n: next.reps, f: next.lapses};
};
