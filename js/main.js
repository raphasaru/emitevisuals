/* ═══════════════════════════════════════════
   MOBILE MENU
   ═══════════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

function closeMenu() {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('active');
  document.body.style.overflow = '';
}

/* ═══════════════════════════════════════════
   TABS
   ═══════════════════════════════════════════ */
document.querySelectorAll('.pf-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pf-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.pf-tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    ScrollTrigger.refresh();
  });
});

/* ═══════════════════════════════════════════
   MODAL (VIDEO + PHOTO)
   ═══════════════════════════════════════════ */
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

function openModal(html) {
  modalContent.innerHTML = html;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  modalContent.innerHTML = '';
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

let pfDragged = false;

document.querySelectorAll('.pf-project').forEach(btn => {
  btn.addEventListener('click', () => {
    if (pfDragged) return;
    const id = btn.dataset.vimeo;
    if (id) {
      openModal(
        `<iframe src="https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0"
          allow="autoplay; fullscreen" allowfullscreen></iframe>`
      );
    }
  });
});

/* ═══════════════════════════════════════════
   PORTFOLIO DRAG SCROLL (mobile/desktop)
   ═══════════════════════════════════════════ */
function makeDraggable(el, onDragFlag) {
  if (!el) return;
  let isDown = false, startX, scrollLeft;
  el.addEventListener('mousedown', e => {
    isDown = true;
    if (onDragFlag) onDragFlag(false);
    el.classList.add('is-grabbing');
    startX = e.pageX - el.offsetLeft;
    scrollLeft = el.scrollLeft;
  });
  el.addEventListener('mouseleave', () => { isDown = false; el.classList.remove('is-grabbing'); });
  el.addEventListener('mouseup', () => { isDown = false; el.classList.remove('is-grabbing'); });
  el.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    if (Math.abs(x - startX) > 5 && onDragFlag) onDragFlag(true);
    el.scrollLeft = scrollLeft - (x - startX) * 1.5;
  });
}

makeDraggable(document.querySelector('.pf-grid'), v => { pfDragged = v; });
makeDraggable(document.querySelector('.photo-grid'), null);

/* ═══════════════════════════════════════════
   CAROUSEL NAV (arrows + dots)
   ═══════════════════════════════════════════ */
function initCarouselNav(gridEl, navEl) {
  if (!gridEl || !navEl) return;
  const dots = navEl.querySelectorAll('.dot');
  const arrows = navEl.querySelectorAll('.carousel-arrow');
  const items = gridEl.children;

  function getIndex() {
    const itemW = items[0].getBoundingClientRect().width + 12; // gap
    return Math.round(gridEl.scrollLeft / itemW);
  }

  function goTo(i) {
    const clamped = Math.max(0, Math.min(i, items.length - 1));
    const itemW = items[0].getBoundingClientRect().width + 12;
    gridEl.scrollTo({ left: clamped * itemW, behavior: 'smooth' });
  }

  function updateDots() {
    const i = getIndex();
    dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
  }

  arrows.forEach(btn => {
    btn.addEventListener('click', () => goTo(getIndex() + Number(btn.dataset.dir)));
  });

  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

  gridEl.addEventListener('scroll', updateDots, { passive: true });
}

initCarouselNav(document.querySelector('.pf-grid'), document.getElementById('nav-videos'));
initCarouselNav(document.querySelector('.photo-grid'), document.getElementById('nav-fotos'));

document.querySelectorAll('.photo-thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    const src = thumb.dataset.img;
    if (src) openModal(`<img src="${src}" alt="Foto"/>`);
  });
});

/* ═══════════════════════════════════════════
   GSAP ANIMATIONS
   ═══════════════════════════════════════════ */
gsap.registerPlugin(ScrollTrigger);

// Hero entrance
gsap.to('.hero-logo-wrap', { opacity: 1, x: 0, duration: 1, delay: 0.3, ease: 'power3.out' });
gsap.to('.hero-profile',   { opacity: 1, x: 0, duration: 1, delay: 0.5, ease: 'power3.out' });

// Section labels — clipPath reveal
gsap.utils.toArray('[data-anim="label"]').forEach(el => {
  gsap.to(el, {
    clipPath: 'inset(0 0% 0 0)',
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 85%' }
  });
});

// Portfolio title — fade up
gsap.from('.pf-title', {
  opacity: 0, y: 24, duration: 0.7, ease: 'power2.out',
  scrollTrigger: { trigger: '.pf-title', start: 'top 88%', once: true }
});

// Service cards — staggered fade up
gsap.utils.toArray('.service-card').forEach((card, i) => {
  gsap.to(card, {
    opacity: 1, y: 0, duration: 0.6,
    delay: i * 0.1,
    ease: 'power2.out',
    scrollTrigger: { trigger: card, start: 'top 88%' }
  });
});

// Pricing cards — scale + fade
gsap.utils.toArray('.pricing-card').forEach((card, i) => {
  gsap.to(card, {
    opacity: 1, scale: 1, duration: 0.6,
    delay: i * 0.15,
    ease: 'power2.out',
    scrollTrigger: { trigger: card, start: 'top 88%' }
  });
});

// Portfolio thumbs — fade in
gsap.utils.toArray('.pf-project, .photo-thumb').forEach((el, i) => {
  gsap.from(el, {
    opacity: 0, y: 30, duration: 0.5,
    delay: (i % 3) * 0.1,
    ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 92%', once: true }
  });
});

// Parallax — hero profile
gsap.to('#heroProfile img', {
  y: 60,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true
  }
});

// Parallax — interlude text
gsap.to('#interludeText', {
  y: -80,
  ease: 'none',
  scrollTrigger: {
    trigger: '.interlude',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true
  }
});
