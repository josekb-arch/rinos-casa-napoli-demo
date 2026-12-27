(() => {
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Drawer
  const btn = document.getElementById('menuBtn');
  const drawer = document.getElementById('drawer');
  const setDrawer = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('span').textContent = open ? 'Cerrar' : 'Menú';
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setDrawer(false); });

  // Menu tabs
  const tabs = [...document.querySelectorAll('.tab')];
  const groups = [...document.querySelectorAll('.menu__group')];
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => { x.classList.toggle('is-active', x === t); x.setAttribute('aria-selected', String(x === t)); });
    const cat = t.dataset.cat;
    groups.forEach(g => {
      const show = cat === 'all' || g.dataset.cat === cat;
      g.hidden = !show;
      if (show) { g.style.animation = 'none'; void g.offsetWidth; g.style.animation = ''; }
    });
  }));

  // Reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Parallax on polaroids (desktop pointer)
  const floats = [...document.querySelectorAll('[data-depth]')];
  if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5);
      const y = (e.clientY / window.innerHeight - 0.5);
      floats.forEach(f => { f.style.translate = (-x * f.dataset.depth) + 'px ' + (-y * f.dataset.depth) + 'px'; });
    }, { passive: true });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
