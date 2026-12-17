// TopoFlow landing — small, plain interactions. No frameworks.
(function () {
  // Mobile menu
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('mobileNav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  // Review demo: amber = confirm in one tap, red = "read it" needs a second look then confirm.
  var countEl = document.getElementById('reviewCount');
  var doneEl = document.getElementById('reviewDone');
  var values = Array.prototype.slice.call(document.querySelectorAll('.value[data-state="confirm"], .value[data-state="fix"]'));
  var remaining = values.length;

  function refresh() {
    if (!countEl) return;
    countEl.textContent = remaining === 0 ? 'ALL CHECKED' : remaining + (remaining === 1 ? ' LEFT' : ' LEFT');
    if (remaining === 0 && doneEl) doneEl.hidden = false;
  }

  values.forEach(function (el) {
    var stateEl = el.querySelector('.value-state');
    var original = stateEl.textContent;
    el.addEventListener('click', function () {
      if (el.classList.contains('done')) return;
      if (el.dataset.state === 'fix' && !el.dataset.looked) {
        // First tap on a red value: show the close-up step (simulated by the note), then allow confirming.
        el.dataset.looked = '1';
        stateEl.textContent = 'Check the scan, then tap to confirm the reading';
        el.style.background = '#FBEFCB';
        return;
      }
      el.classList.add('done');
      el.dataset.state = 'done';
      stateEl.textContent = el.dataset.looked ? 'Confirmed by reviewer ✓' : 'Confirmed ✓';
      remaining -= 1;
      refresh();
    });
    el.setAttribute('aria-label', el.textContent.trim() + ' — ' + original);
  });
  refresh();
})();
