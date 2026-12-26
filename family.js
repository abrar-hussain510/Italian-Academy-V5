'use strict';

/* My Italian family: eleven 3D characters who talk with the learner. The page itself lives in family/ and opens inside the app. */
(function () {
  window.familyLink = {
    right() { addXP(2); },
    finished(id) { state.family = {...state.family, [id]: 1}; save(); },
    seen: () => ({...state.family}),
    sound: () => state.effects !== false
  };
  window.familyFit = () => {
    const frame = document.querySelector('.fam-frame'); if (!frame) return;
    const bar = [...document.querySelectorAll('nav, .bottom-nav, .j-nav')].map(item => item.getBoundingClientRect()).find(box => box.width > innerWidth * .6 && box.height && box.bottom > innerHeight - 40 && box.top > innerHeight * .6);
    frame.style.height = Math.max(480, Math.round((bar ? bar.top : innerHeight) - Math.max(0, frame.getBoundingClientRect().top + scrollY) - 8)) + 'px';
  };
  addEventListener('resize', familyFit);
  VIEWS.family7 = () => { setTimeout(familyFit, 0); return '<iframe class="fam-frame" src="./family/index.html" title="My Italian family" allow="autoplay" onload="familyFit()"></iframe>'; };
  const practise = VIEWS.practise7;
  VIEWS.practise7 = () => {
    const html = practise(), at = html.indexOf('<h2 class="j-h">Native Italian</h2>'), done = Object.keys(state.family || {}).length;
    const card = `<button class="fam-card" onclick="go('family7')"><img src="./family/face-family.jpg" alt="" width="900" height="860" loading="lazy"><span><b>My Italian family</b><small>${done ? `You talked with ${done} of 11` : '11 characters talk with you'}</small></span></button>`;
    return at < 0 ? html + card : html.slice(0, at) + card + html.slice(at);
  };
})();
