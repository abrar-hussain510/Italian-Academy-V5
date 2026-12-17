'use strict';

const lessonWorkshops = new Map(Object.entries(expandedA1).map(([id, lesson]) => [Number(id), lesson]));
for (const [id, lesson] of addedWorkshops) lessonWorkshops.set(id, lesson);

const courseWithLegacyPractice = VIEWS.course5;
VIEWS.course5 = () => {
  const page = courseWithLegacyPractice();
  const lesson = LESSONS[courseId]?.level === state.level && lessonWorkshops.get(courseId);
  if (!lesson) return page;
  const [italian, english] = lesson.explanation;
  const heading = addedWorkshops.has(courseId) ? 'Guided practice' : lesson.title;
  const [verbTitle, forms] = lesson.verb;
  const [reading, readingPrompt, readingAnswer] = lesson.reading;
  const [audio, listeningPrompt, listeningAnswer] = lesson.listening;
  const [writingPrompt, writingModel] = lesson.writing;
  const [mistake, correction, reason] = lesson.correction;
  const levelLessons = LESSONS.filter(item => item.level === state.level);
  const index = levelLessons.findIndex(item => item.id === courseId);
  const previous = levelLessons[index - 1];
  const next = levelLessons[index + 1];
  return page + `<section class="card lesson-workshop" aria-labelledby="workshopTitle">
    <h2 id="workshopTitle">${esc(heading)}</h2>
    <ul>${lesson.objectives.map(objective => `<li>${esc(objective)}</li>`).join('')}</ul>
    <h3>Rule and sentence pattern</h3><p lang="it">${esc(italian)}</p><p>${esc(english)}</p><p>${esc(lesson.construction)}</p>
    <p><b>${esc(verbTitle)}</b><br><span lang="it">${esc(forms)}</span> ${audioBtn(forms)}</p>
    <h3>Vocabulary</h3>
    <dl>${lesson.words.map(([word, gender, plural, translation, example, , note]) => `<dt><b lang="it">${esc(word)}</b> ${audioBtn(word + ', ' + plural)}</dt>
    <dd>${esc(translation)} · ${esc(gender)} · <span lang="it">${esc(plural)}</span><br><span lang="it">${esc(example)}</span> ${audioBtn(example)}${(() => { const n = window.vocabNotes ? window.vocabNotes(example, note) : {remember: Array.isArray(note) ? note : null}; return [...(n.remember || []), ...(n.verb || [])].map(line => `<br><i>${esc(line)}</i>`).join(''); })()}</dd>`).join('')}</dl>
    <h3>Formal and informal</h3>
    ${lesson.registers.map(([register, line, translation]) => `<p><b>${esc(register)}</b><br><span lang="it">${esc(line)}</span> ${audioBtn(line)}<br>${esc(translation)}</p>`).join('')}
    <h3>Conversation</h3>
    ${lesson.dialogue.map(([speaker, line, translation]) => `<p><b>${esc(speaker)}</b><br><span lang="it">${esc(line)}</span> ${audioBtn(line)}<br>${esc(translation)}</p>`).join('')}
    <h3>Reading</h3><p lang="it">${esc(reading)}</p><p>${esc(readingPrompt)}</p>
    <details><summary>Check the reading answer</summary><p>${esc(readingAnswer)}</p></details>
    <h3>Listening and speaking</h3><p>${esc(listeningPrompt)} ${audioBtn(audio)}</p>
    <details><summary>Read the transcript and answer</summary><p lang="it">${esc(audio)}</p><p>${esc(listeningAnswer)}</p></details>
    <p>${esc(lesson.speaking)}</p>
    <h3>Writing</h3><label for="workshopWriting">${esc(writingPrompt)}</label>
    <textarea id="workshopWriting" rows="3">${esc(state.workshopDrafts?.[courseId] || '')}</textarea>
    <details><summary>Compare with a model</summary><p lang="it">${esc(writingModel)}</p><p>Compare your response with the model, or ask a tutor to review your writing.</p></details>
    <h3>Common mistake</h3><p><del lang="it">${esc(mistake)}</del><br><b lang="it">${esc(correction)}</b><br>${esc(reason)}</p>
    <h3>Lesson assessment</h3>
    <form id="workshopAssessment">
    ${lesson.questions.map(([prompt, choices, , , kind], index) => `<fieldset class="greeting-question"><legend>${index + 1}. ${esc(prompt)}</legend>
    ${kind === 'listen' ? audioBtn(audio) : ''}
    ${choices.map((choice, option) => `<label><input type="radio" name="workshop-${index}" value="${option}"> ${esc(choice)}</label>`).join('')}
    <p class="muted" id="workshopFeedback${index}"></p></fieldset>`).join('')}
    <button class="primary" type="submit">Check lesson assessment</button>
    <p id="workshopScore" role="status">${Number.isInteger(state.workshopScores?.[courseId]) ? `Last score: ${state.workshopScores[courseId]} of ${lesson.questions.length}` : ''}</p>
    </form>
    <div class="row">${previous ? `<button onclick="courseOpen5(${previous.id})">Previous lesson</button>` : ''}
    ${next ? `<button onclick="courseOpen5(${next.id})">Next lesson</button>` : `<button onclick="go('course5')">All lessons</button>`}</div></section>`;
};

document.addEventListener('change', event => {
  if (event.target.id !== 'workshopWriting') return;
  state.workshopDrafts = {...state.workshopDrafts, [courseId]: event.target.value};
  save();
});

document.addEventListener('submit', event => {
  if (event.target.id !== 'workshopAssessment') return;
  event.preventDefault();
  const lesson = lessonWorkshops.get(courseId);
  if (!lesson) return;
  const answers = new FormData(event.target);
  const score = $('workshopScore');
  if (lesson.questions.some((_, index) => !answers.has(`workshop-${index}`))) {
    score.textContent = 'Answer every question before checking your score.';
    return;
  }
  let correct = 0;
  lesson.questions.forEach(([, , key, explanation], index) => {
    const matches = Number(answers.get(`workshop-${index}`)) === key;
    correct += Number(matches);
    $(`workshopFeedback${index}`).textContent = `${matches ? 'Correct.' : 'Review.'} ${explanation}`;
  });
  score.textContent = `${correct} of ${lesson.questions.length} correct`;
  state.workshopScores = {...state.workshopScores, [courseId]: correct};
  save();
});
