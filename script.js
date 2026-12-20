/* Static HTML is fully usable without scripts. Only enhance layout and motion after load. */
(() => {
  const nav = document.querySelector('#navigation');
  const menu = document.querySelector('.menu-toggle');
  const narrow = matchMedia('(max-width: 900px)');
  function setMenu(open, restore = false) {
    menu.setAttribute('aria-expanded', String(open));
    nav.hidden = narrow.matches && !open;
    if (restore) menu.focus();
  }
  function syncNavigation() {
    menu.hidden = !narrow.matches;
    setMenu(false);
  }
  syncNavigation();
  narrow.addEventListener('change', syncNavigation);
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !narrow.matches) return;
    setMenu(false);
    // Transfer keyboard focus to the destination rather than a now-hidden link.
    const target = document.getElementById(link.hash.slice(1));
    if (target && event.detail === 0) {
      const heading = target.querySelector('h2') || target;
      heading.setAttribute('tabindex', '-1');
      heading.focus({preventScroll:true});
      heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), {once:true});
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && narrow.matches && menu.getAttribute('aria-expanded') === 'true') setMenu(false, true);
  });

  // Section links are anchors, not simulated application routes.
  if ('IntersectionObserver' in window) {
    const links = [...nav.querySelectorAll('a')];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach(link => {
          if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    }, {rootMargin:'-26% 0px -54% 0px'});
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
  }

  // Mailto has no backend; do not imply delivery or claim successful submission.
  const form = document.querySelector('[data-contact]');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent('Project enquiry from ' + data.get('name'));
    const body = encodeURIComponent('Name: ' + data.get('name') + '\nEmail: ' + data.get('email') + '\n\n' + data.get('message'));
    form.querySelector('.form-note').textContent = 'Your email app should open. Review and send the draft there.';
    location.href = 'mailto:hello@dexterpamplona.design?subject=' + subject + '&body=' + body;
  });

  // GSAP is vendored during the build. No library, no motion, no lost content.
  if (!window.gsap) return;
  const gsap = window.gsap;
  const card = document.querySelector('[data-card]');
  const swing = document.querySelector('[data-swing]');
  const stage = document.querySelector('[data-stage]');
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', context => {
    // The portrait and headline remain visible even during initial motion.
    gsap.fromTo('.hero-content', {y:12}, {y:0, duration:.75, ease:'power2.out', clearProps:'transform'});
    gsap.fromTo(card, {rotation:-9, y:-10}, {rotation:-5, y:0, duration:1, ease:'elastic.out(1,.7)'});
    swing.hidden = false;
    const move = () => {
      gsap.killTweensOf(card);
      gsap.fromTo(card, {rotation:9, y:0}, {rotation:-5, duration:1.8, ease:'elastic.out(1,.28)'});
    };
    const pointerMove = event => {
      if (event.pointerType !== 'mouse') return;
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      gsap.to(card, {rotation:-5+x*10, duration:.45, ease:'power2.out', overwrite:'auto'});
    };
    const pointerLeave = () => gsap.to(card, {rotation:-5, duration:.6, ease:'power2.out', overwrite:'auto'});
    swing.addEventListener('click', move);
    stage.addEventListener('pointermove', pointerMove, {passive:true});
    stage.addEventListener('pointerleave', pointerLeave);
    // Observe the logo strip itself, so the motion plays when its marks enter view.
    // The skills sequence presents each technology group in reading order.
    // Keep headings, text and logos visible without JS, and animate only the marks.
    // Context registration captures tweens created asynchronously by the observer.
    context.add('reveal', entry => {
      if (entry.target.matches('.tech-list')) {
        gsap.timeline().fromTo(entry.target.querySelectorAll('.tech-mark'),
          {y:12, scale:.86},
          {y:0, scale:1, duration:.68, stagger:.085, ease:'power3.out', clearProps:'transform'});
      } else {
        gsap.fromTo(entry.target,{y:12},{y:0,duration:.7,ease:'power2.out',clearProps:'transform'});
      }
    });
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        context.reveal(entry);
      });
    },{threshold:.2}) : null;
    document.querySelectorAll('.project,.tech-list,.timeline article').forEach(element => observer?.observe(element));
    return () => {
      observer?.disconnect();
      swing.hidden = true;
      swing.removeEventListener('click',move);
      stage.removeEventListener('pointermove',pointerMove);
      stage.removeEventListener('pointerleave',pointerLeave);
      gsap.killTweensOf(card);
      gsap.set([card, ...document.querySelectorAll('.project,.tech-mark,.timeline article')],{clearProps:'transform'});
    };
  });
  addEventListener('pagehide', event => { if (!event.persisted) media.revert(); });
})();
