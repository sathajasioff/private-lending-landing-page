// ---------------------------------------------------------------
// Partner lender logos: add real logo URLs here and they replace
// the text chips automatically. Example:
// { name: "Banque Nationale", src: "https://.../logo.png" }
// ---------------------------------------------------------------
var LENDER_LOGOS = [];

(function renderLenders() {
  var row = document.getElementById('lender-logos');
  if (!row || !LENDER_LOGOS.length) return;
  row.innerHTML = '';
  LENDER_LOGOS.forEach(function (l) {
    var img = document.createElement('img');
    img.src = l.src; img.alt = l.name; img.loading = 'lazy';
    row.appendChild(img);
  });
})();

// Mobile menu
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
  });
})();

// VSL: big play button starts the video with sound
(function () {
  var video = document.getElementById('vsl');
  if (!video) return;
  var frame = video.closest('.vsl-frame');
  frame.querySelector('.vsl-play').addEventListener('click', function () {
    video.muted = false;
    video.play();
  });
  video.addEventListener('play', function () { frame.classList.add('playing'); });
})();

// FAQ: keep only one answer open at a time
document.querySelectorAll('.faq details').forEach(function (d) {
  d.addEventListener('toggle', function () {
    if (!d.open) return;
    document.querySelectorAll('.faq details').forEach(function (o) { if (o !== d) o.open = false; });
  });
});

// Multi-step eligibility popup
(function () {
  var quiz = document.getElementById('quiz');
  if (!quiz) return;
  var steps = quiz.querySelectorAll('.quiz-step');
  var bar = document.getElementById('quiz-bar');
  var label = document.getElementById('quiz-step-label');
  var formSection = document.getElementById('admissibilite');
  var answers = {};
  var lastFocus = null;
  var TOTAL = 4;

  function show(step) {
    steps.forEach(function (s) { s.classList.toggle('active', s.getAttribute('data-step') === String(step)); });
    var n = Number(step);
    if (n) {
      bar.style.width = (n / TOTAL * 100) + '%';
      label.textContent = 'Question ' + n + ' de ' + TOTAL;
      label.style.visibility = 'visible';
    } else {
      bar.style.width = '100%';
      label.style.visibility = 'hidden';
    }
    var first = quiz.querySelector('.quiz-step.active button, .quiz-step.active a');
    if (first) first.focus();
  }

  function open() {
    lastFocus = document.activeElement;
    answers = {};
    quiz.hidden = false;
    document.body.classList.add('quiz-open');
    show(1);
  }

  function close() {
    quiz.hidden = true;
    document.body.classList.remove('quiz-open');
    if (lastFocus) lastFocus.focus();
  }

  function goToForm() {
    close();
    try { sessionStorage.setItem('xperto_quiz_answers', JSON.stringify(answers)); } catch (e) {}
    formSection.classList.add('qualified');
    formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Every CTA that points to the survey opens the popup first
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('a[href="#admissibilite"], [data-open-quiz]');
    if (!trigger || quiz.contains(trigger)) return;
    if (formSection.classList.contains('qualified') && trigger.tagName === 'A') return; // already qualified: go straight to form
    e.preventDefault();
    open();
  });

  quiz.querySelectorAll('[data-close-quiz]').forEach(function (b) { b.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !quiz.hidden) close(); });

  quiz.querySelectorAll('[data-answer]').forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-answer');
      var val = b.getAttribute('data-value');
      answers[key] = val;
      if (key === 'owner') return show(val === 'oui' ? 2 : 'not-owner');
      if (key === 'debt') return show(3);
      if (key === 'income') return show(4);
      if (key === 'commit') return show(val === 'oui' ? 'qualified' : 'later');
    });
  });

  document.getElementById('quiz-continue').addEventListener('click', goToForm);
})();

// Sticky mobile CTA: show after the hero, hide while the survey is on screen
(function () {
  var cta = document.querySelector('.sticky-cta');
  var form = document.getElementById('admissibilite');
  var hero = document.querySelector('.hero');
  if (!cta || !form || !hero || !('IntersectionObserver' in window)) return;
  var heroVisible = true, formVisible = false;
  function update() { cta.classList.toggle('hidden', heroVisible || formVisible); }
  cta.classList.add('hidden');
  new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }, { threshold: 0 }).observe(hero);
  new IntersectionObserver(function (e) { formVisible = e[0].isIntersecting; update(); }, { threshold: 0.15 }).observe(form);
})();

document.getElementById('year').textContent = new Date().getFullYear();
