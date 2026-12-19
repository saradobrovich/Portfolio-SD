// Menu mobile
(function () {
  var nav = document.querySelector('.nav');
  var btn = document.querySelector('.nav__toggle');
  if (nav && btn) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', false); });
    });
  }
})();

// Come lavoro: schede a cartella
(function () {
  var stack = document.getElementById('steps');
  if (!stack) return;
  var cards = Array.prototype.slice.call(stack.querySelectorAll('.step'));
  var CLOSED = 24, MIN_OPEN = 340, current = 0;

  function openHeight(card) {
    var body = card.querySelector('.step__body');
    return Math.max(MIN_OPEN, body.scrollHeight + 22 + 70);
  }
  function render() {
    var h = CLOSED;
    cards.forEach(function (c, i) {
      var on = i === current;
      c.classList.toggle('is-open', on);
      c.querySelector('.step__tab').setAttribute('aria-expanded', on);
      c.style.height = (on ? openHeight(c) : CLOSED) + 'px';
      if (on) h = openHeight(c);
    });
    stack.style.height = h + 'px';
  }
  function go(i) { current = i < 0 ? -1 : (i + cards.length) % cards.length; render(); }

  cards.forEach(function (c, i) {
    c.addEventListener('click', function () { go(current === i ? -1 : i); });
    c.querySelector('.step__tab').addEventListener('click', function (e) { e.stopPropagation(); go(current === i ? -1 : i); });
    c.querySelectorAll('.step__arrow').forEach(function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); go(i + parseInt(b.dataset.dir, 10)); });
    });
  });
  window.addEventListener('resize', render);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(render);
  render();
})();

// Software: filtri e scorrimento dei loghi
(function () {
  var track = document.getElementById('marquee');
  if (!track) return;
  var base = Array.prototype.slice.call(track.querySelectorAll('img'));
  var pills = document.querySelectorAll('.pill');
  function show(filter) {
    track.innerHTML = '';
    var list = base.filter(function (l) { return filter === 'all' || l.dataset.group === filter; });
    for (var k = 0; k < 8; k++) {
      list.forEach(function (l) {
        var c = l.cloneNode(true);
        if (k > 0) { c.alt = ''; c.setAttribute('aria-hidden', 'true'); }
        track.appendChild(c);
      });
    }
    track.style.setProperty('--dur', list.length * 4 + 's');
  }
  pills.forEach(function (p) {
    p.addEventListener('click', function () {
      pills.forEach(function (q) { q.setAttribute('aria-pressed', q === p); });
      show(p.dataset.filter);
    });
  });
  show('all');
})();

// Caroselli: frecce, trascinamento col mouse e tastiera
document.querySelectorAll('.carousel__track').forEach(function (t) {
  var box = t.parentNode;
  t.setAttribute('tabindex', '0');
  t.setAttribute('aria-label', 'Carosello di immagini, scorri con le frecce');
  function step(dir) { t.scrollBy({ left: dir * t.clientWidth, behavior: 'smooth' }); }
  [['prev', '\u2190', 'Immagine precedente', -1], ['next', '\u2192', 'Immagine successiva', 1]].forEach(function (d) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'carousel__btn carousel__btn--' + d[0];
    b.textContent = d[1]; b.setAttribute('aria-label', d[2]);
    b.addEventListener('click', function () { step(d[3]); });
    box.appendChild(b);
  });
  t.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  // trascinamento col mouse
  var down = false, startX = 0, startLeft = 0, moved = false;
  t.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse') return;
    down = true; moved = false; startX = e.clientX; startLeft = t.scrollLeft;
  });
  window.addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = e.clientX - startX;
    if (Math.abs(dx) > 4) { moved = true; t.style.scrollSnapType = 'none'; t.style.cursor = 'grabbing'; }
    t.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', function () {
    if (!down) return;
    down = false; t.style.cursor = '';
    var w = t.clientWidth;
    t.scrollTo({ left: Math.round(t.scrollLeft / w) * w, behavior: 'smooth' });
    setTimeout(function () { t.style.scrollSnapType = ''; }, 400);
  });
  t.addEventListener('dragstart', function (e) { e.preventDefault(); });
});

// Chi sono: tooltip degli oggetti anche al tocco
document.querySelectorAll('.has-tip').forEach(function (el) {
  el.setAttribute('tabindex', '0');
  el.addEventListener('click', function () { el.classList.toggle('is-open'); });
});
