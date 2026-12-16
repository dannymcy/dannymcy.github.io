/* Homepage behaviour. Plain JavaScript, no dependencies.
   The page works without it: every paper and news item is simply shown. */

/* ------------------------------------------------------------ dark mode */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();

/* -------------------------------------------- nav border + current section */
(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll('.nav-links a'));
  var sections = links.map(function (a) {
    return document.getElementById(a.getAttribute('href').slice(1));
  });

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 24);

    var current = null;
    sections.forEach(function (sec, i) {
      if (sec && sec.getBoundingClientRect().top <= 120) current = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ------------------------------------------------------------ older news */
/* Shows the six most recent items; the rest sit behind a toggle. */
(function () {
  var list = document.querySelector('#news .card > ul');
  if (!list || list.children.length <= 6) return;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ghost-btn';
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span>Show older news</span>' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  list.insertAdjacentElement('afterend', btn);

  btn.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('span').textContent = open ? 'Hide older news' : 'Show older news';
  });
})();

/* --------------------------------------------------- publication filters */
/* "All" keeps the order the papers are written in publications.md.
   A theme shows only its papers, sorted by their data-rank. */
(function () {
  var list = document.getElementById('pubs');
  var bar = document.getElementById('filters');
  if (!list || !bar) return;

  var pubs = Array.prototype.slice.call(list.querySelectorAll('.publication'));
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));

  pubs.forEach(function (p, i) { p.setAttribute('data-index', i); });

  function select(btn) {
    var tag = btn.getAttribute('data-filter');
    var all = tag === 'all';
    var key = all ? 'data-index' : 'data-rank';

    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });

    pubs.slice().sort(function (a, b) {
      return Number(a.getAttribute(key)) - Number(b.getAttribute(key));
    }).forEach(function (p) {
      p.hidden = !(all || p.getAttribute('data-group') === tag);
      list.appendChild(p);
    });
  }

  buttons.forEach(function (btn) {
    var tag = btn.getAttribute('data-filter');
    var n = tag === 'all'
      ? pubs.length
      : pubs.filter(function (p) { return p.getAttribute('data-group') === tag; }).length;
    btn.insertAdjacentHTML('beforeend', ' <span class="count">' + n + '</span>');
    btn.addEventListener('click', function () { select(btn); });
  });
})();

/* ------------------------------------------------------ reveal on scroll */
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });

  Array.prototype.forEach.call(items, function (el) { io.observe(el); });
})();
