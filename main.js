// Paste a form service address here (for example a Formspree endpoint) to turn the contact form on.
// While it is empty, the page shows the Instagram message card instead.
const FORM_ENDPOINT = '';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

// Menu
const burger = $('#burger'), drawer = $('#drawer');
const setMenu = open => {
  drawer.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
};
burger.addEventListener('click', () => setMenu(!drawer.classList.contains('open')));
drawer.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
matchMedia('(min-width:1101px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

// Tabs
function tabs(selector, show) {
  const all = $$(selector);
  const pick = t => {
    all.forEach(x => { x.setAttribute('aria-selected', x === t); x.tabIndex = x === t ? 0 : -1; });
    show(t);
  };
  all.forEach((t, i) => {
    t.tabIndex = i ? -1 : 0;
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = all[(i + d + all.length) % all.length];
      pick(n); n.focus();
    });
  });
}
tabs('.tab', t => $$('#watch .panel').forEach(p => p.hidden = p.id !== t.dataset.p));
tabs('.ctab', t => $$('table.cl').forEach(p => p.hidden = p.dataset.c !== t.dataset.c));

// Videos play on the page; without JavaScript the links still open the platform.
const box = $('#vbox'), frame = $('#vframe');
const players = {
  vimeo: ['Vimeo', id => `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`],
  youtube: ['YouTube', id => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`],
  instagram: ['Instagram', id => `https://www.instagram.com/p/${id}/embed/`],
};
$$('[data-video]').forEach(a => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || !box.showModal) return;
  e.preventDefault();
  const [kind, id] = a.dataset.video.split(':'), [label, src] = players[kind];
  const row = a.closest('.film');
  const title = (a.querySelector('.ttl') || (row || a).querySelector('b')).textContent;
  const f = document.createElement('iframe');
  f.src = src(id);
  f.title = title;
  f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  $('#vtitle').textContent = title;
  $('#vlink').textContent = `Open on ${label}`;
  $('#vlink').href = a.href;
  box.classList.toggle('tall', 'tall' in a.dataset);
  frame.replaceChildren(f);
  box.showModal();
}));
$('#vclose').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box) box.close(); });
box.addEventListener('close', () => frame.replaceChildren());

// Contact form
const form = $('#cform');
if (FORM_ENDPOINT) { form.hidden = false; $('#cnote').hidden = true; }
form.addEventListener('submit', async e => {
  e.preventDefault();
  let bad = null;
  form.querySelectorAll('[required]').forEach(i => {
    const ok = i.value.trim() && i.checkValidity();
    i.classList.toggle('err', !ok);
    i.setAttribute('aria-invalid', !ok);
    if (!ok && !bad) bad = i;
  });
  if (bad) { bad.focus(); return; }
  const out = $('#cok'), btn = form.querySelector('[type=submit]');
  btn.disabled = true;
  try {
    const r = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error(r.status);
    out.textContent = 'Thanks! Your note has been sent.';
    form.reset();
  } catch {
    out.textContent = "Sorry, that didn't send. Please try again, or message @sheri_effres on Instagram.";
  }
  out.classList.add('show');
  btn.disabled = false;
});
