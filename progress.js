'use strict';

const AcademyProgress = (() => {
  const activeKey = 'italianAcademy6Preview';
  const legacyKey = 'italianAcademy5';
  const format = 'italian-academy-progress';
  const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);

  function parse(raw) {
    try {
      const value = JSON.parse(raw);
      return isRecord(value) ? value : null;
    } catch {
      return null;
    }
  }

  function load(storage) {
    try {
      const current = storage.getItem(activeKey);
      const legacy = storage.getItem(legacyKey);
      return {
        data: parse(current) ?? parse(legacy) ?? {},
        issue: current !== null && !parse(current) ? 'Existing V6 data could not be read. Export a backup before repairing it.' :
          legacy !== null && !parse(legacy) ? 'Existing V5 data could not be read. It is included in backups.' : '',
        protect: current !== null && !parse(current)
      };
    } catch {
      return { data: {}, issue: 'Browser storage is unavailable.', protect: true };
    }
  }

  function backup(storage, data) {
    const originals = {};
    for (const key of [activeKey, legacyKey]) originals[key] = storage.getItem(key);
    return { format, version: 1, exportedAt: new Date().toISOString(), data, originals };
  }

  function readBackup(raw) {
    const file = parse(raw);
    if (!file || file.format !== format || file.version !== 1 || !isRecord(file.data)) {
      throw new Error('Choose a version 1 Italian Academy backup.');
    }
    const data = file.data;
    const validString = value => typeof value === 'string';
    const validCount = value => Number.isSafeInteger(value) && value >= 0;
    const checks = {
      level: value => ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(value),
      done: value => Array.isArray(value) && value.every(validCount),
      fav: value => Array.isArray(value) && value.every(validString),
      custom: value => Array.isArray(value) && value.every(entry => Array.isArray(entry) && entry.length >= 2 && entry.every(validString)),
      theme: value => ['dark', 'light', 'auto'].includes(value),
      speed: value => typeof value === 'number' && value >= 0.1 && value <= 2,
      course5: isRecord,
      v6: value => isRecord(value) && (!value.run || (
        isRecord(value.run) && Array.isArray(value.run.qs) && Array.isArray(value.run.answers) &&
        checks.level(value.run.level) && validCount(value.run.i) && value.run.i <= value.run.qs.length && value.run.answers.length === value.run.i &&
        value.run.qs.every(question => isRecord(question) && [question.q, question.a, question.kind].every(validString)) &&
        value.run.answers.every(answer => isRecord(answer) && [answer.q, answer.a, answer.expected].every(validString) && typeof answer.ok === 'boolean')
      )),
      xp: validCount,
      streak: validCount,
      correct: validCount,
      attempts: validCount,
      lastDay: validString,
      voice5: validString,
      placement: value => value === null || ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(value)
    };
    if (Object.entries(checks).some(([key, check]) => own(data, key) && !check(data[key]))) {
      throw new Error('This backup contains invalid progress fields.');
    }
    return Object.fromEntries(Object.entries(data).filter(([key]) => !['__proto__', 'constructor', 'prototype'].includes(key)));
  }

  return { activeKey, load, backup, readBackup };
})();
