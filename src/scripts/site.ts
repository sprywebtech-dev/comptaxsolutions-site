/**
 * Site behaviour: sticky header, menus, entrance fades and hand-drawn highlights. Bundled by Astro from BaseLayout.
 * Forms live in ./forms.ts.
 */
import { annotate } from 'rough-notation';
import './forms';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- Header: after 100px of scrolling it becomes solid and slides in from the top ---------------- */
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header || header.classList.contains('is-static-solid')) return;
  let ticking = false;
  const update = () => {
    header.classList.toggle('is-solid', window.scrollY > 100);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

/* ---------------- Menus ---------------- */
function initMenu() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return;
  const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
  });

  header.querySelectorAll<HTMLButtonElement>('[data-submenu-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.closest('li')?.classList.toggle('is-open', open);
    });
  });

  const closeAll = () => {
    header.querySelectorAll('[aria-expanded="true"]').forEach((el) => el.setAttribute('aria-expanded', 'false'));
    header.querySelectorAll('li.is-open').forEach((li) => li.classList.remove('is-open'));
  };
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeAll();
    header.classList.remove('is-open');
  });
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target as Node)) {
      header.querySelectorAll('li.is-open').forEach((li) => {
        li.classList.remove('is-open');
        li.querySelector('[data-submenu-toggle]')?.setAttribute('aria-expanded', 'false');
      });
    }
  });
}

/* ---------------- Entrance fades ([data-reveal]) and highlights ([data-annotate]) ---------------- */
type AnnotationType = 'highlight' | 'underline' | 'box' | 'circle';

function drawAnnotation(el: HTMLElement) {
  const a = annotate(el, {
    type: (el.dataset.annotate as AnnotationType) || 'highlight',
    color: el.dataset.annotateColor || '#E1B075',
    animate: !reduceMotion,
    animationDuration: Number(el.dataset.annotateDuration || 3000),
    strokeWidth: Number(el.dataset.annotateStroke || 1),
    padding: Number(el.dataset.annotatePadding || 5),
    iterations: Number(el.dataset.annotateIterations || 2),
    multiline: true,
  });
  a.show();
}

function initOnView() {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-annotate]');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => (el.matches('[data-annotate]') ? drawAnnotation(el) : el.classList.add('is-visible')));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        io.unobserve(el);
        if (el.matches('[data-reveal]')) el.classList.add('is-visible');
        // Wait for the fade (if any) and web fonts, so the drawing fits the final text size.
        if (el.matches('[data-annotate]')) {
          const delay = Number(el.dataset.annotateDelay || 300);
          document.fonts.ready.then(() => setTimeout(() => drawAnnotation(el), delay));
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  targets.forEach((el) => io.observe(el));
}

initHeader();
initMenu();
initOnView();
