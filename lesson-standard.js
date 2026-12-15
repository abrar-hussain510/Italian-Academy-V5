'use strict';

/* The complete-lesson standard. Used by the app (Learn progress) and by tools/validate.js. */
const LESSON_TARGETS = {A1: 50, A2: 55, B1: 60, B2: 65, C1: 55, C2: 45};
const FINAL_TARGETS = {A1: 100, A2: 150, B1: 200, B2: 250, C1: 300, C2: 350};

function lessonGaps(lesson) {
  const gaps = [];
  const text = (value, min = 1) => typeof value === 'string' && value.trim().length >= min;
  const list = (value, min) => Array.isArray(value) && value.length >= min;
  if (!lesson || typeof lesson !== 'object') return ['no lesson content'];
  if (!list(lesson.objectives, 3) || !lesson.objectives.every(item => text(item, 10))) gaps.push('3 learning objectives');
  if (!list(lesson.explanation, 2) || !text(lesson.explanation[0], 60) || !text(lesson.explanation[1], 60)) gaps.push('Italian and English explanation');
  if (!list(lesson.pronunciation, 2) || !text(lesson.pronunciation[0], 20) || !text(lesson.pronunciation[1], 5)) gaps.push('pronunciation focus');
  if (!list(lesson.words, 6) || !lesson.words.every(word => Array.isArray(word) && word.length >= 6 && word.slice(0, 6).every(part => text(part)))) {
    gaps.push('6 vocabulary items with gender, plural, translation and translated example');
  }
  if (!text(lesson.construction, 40)) gaps.push('sentence construction');
  if (!list(lesson.verb, 2) || !text(lesson.verb[0]) || !text(lesson.verb[1], 10)) gaps.push('verb forms');
  const registers = Array.isArray(lesson.registers) ? lesson.registers.map(row => row?.[0]) : [];
  if (!registers.includes('Formal') || !registers.includes('Informal')) gaps.push('formal and informal examples');
  if (!list(lesson.dialogue, 6)) gaps.push('conversation of 6 or more lines');
  if (!list(lesson.reading, 3) || !text(lesson.reading[0], 120) || !text(lesson.reading[1]) || !text(lesson.reading[2])) gaps.push('reading passage with comprehension');
  if (!list(lesson.listening, 3) || !text(lesson.listening[0], 50) || !text(lesson.listening[1]) || !text(lesson.listening[2])) gaps.push('listening with transcript');
  if (!text(lesson.speaking, 30)) gaps.push('speaking task');
  if (!list(lesson.writing, 3) || !lesson.writing.every(part => text(part))) gaps.push('writing task, model answer and review guidance');
  if (!list(lesson.corrections, 2) || !lesson.corrections.every(row => Array.isArray(row) && row.length === 3 && row.every(part => text(part)))) gaps.push('2 common mistakes with corrections');
  const questions = Array.isArray(lesson.questions) ? lesson.questions : [];
  const prompts = new Set(questions.map(question => String(question?.[0]).trim().toLowerCase()));
  const valid = questions.every(question => Array.isArray(question) && text(question[0]) && Array.isArray(question[1]) &&
    question[1].length >= 3 && new Set(question[1]).size === question[1].length &&
    Number.isInteger(question[2]) && question[2] >= 0 && question[2] < question[1].length && text(question[3], 8));
  if (questions.length < 10 || prompts.size !== questions.length || !valid) gaps.push('10 unique assessment questions with answers and explanations');
  return gaps;
}

if (typeof module !== 'undefined') module.exports = {LESSON_TARGETS, FINAL_TARGETS, lessonGaps};
