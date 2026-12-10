// VSL: big play button starts the video with sound
(function () {
  var video = document.getElementById('vsl');
  if (!video) return;
  var frame = video.closest('.vsl-frame');
  var playBtn = frame.querySelector('.vsl-play');
  playBtn.addEventListener('click', function () {
    video.muted = false;
    video.play();
  });
  video.addEventListener('play', function () { frame.classList.add('playing'); });
  video.addEventListener('pause', function () { if (video.currentTime === 0) frame.classList.remove('playing'); });
})();

// FAQ: keep only one answer open at a time
document.querySelectorAll('.faq details').forEach(function (d) {
  d.addEventListener('toggle', function () {
    if (!d.open) return;
    document.querySelectorAll('.faq details').forEach(function (o) { if (o !== d) o.open = false; });
  });
});

// Sticky mobile CTA: hide while the survey is on screen
(function () {
  var cta = document.querySelector('.sticky-cta');
  var form = document.getElementById('admissibilite');
  if (!cta || !form || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    cta.classList.toggle('hidden', entries[0].isIntersecting);
  }, { threshold: 0.15 }).observe(form);
})();

document.getElementById('year').textContent = new Date().getFullYear();
