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
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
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

document.querySelectorAll('.video-thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    const id = thumb.dataset.vimeo;
    if (id) {
      openModal(
        `<iframe src="https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0"
          allow="autoplay; fullscreen" allowfullscreen></iframe>`
      );
    }
  });
});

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
gsap.utils.toArray('.video-thumb, .photo-thumb').forEach((el, i) => {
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
