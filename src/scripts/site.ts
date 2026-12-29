document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

const header = document.querySelector<HTMLElement>('[data-header]');
const overlay = header?.dataset.overlay === 'true';

function syncHeader() {
  if (!header || !overlay) return;
  const solid = window.scrollY > 24;
  header.classList.toggle('is-solid', solid);
  header.classList.toggle('is-overlay', !solid);
}

syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const menuLabel = document.querySelector<HTMLElement>('[data-menu-label]');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  menu?.classList.toggle('is-open', !open);
  if (menuLabel) {
    menuLabel.textContent = open
      ? (toggle.dataset.openLabel ?? menuLabel.textContent)
      : (toggle.dataset.closeLabel ?? menuLabel.textContent);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    toggle.click();
    toggle.focus();
  }
});

if (!reduceMotion && !saveData) {
  document.documentElement.classList.add('js-motion');
  const reveals = document.querySelectorAll<HTMLElement>('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
  );
  reveals.forEach((el) => observer.observe(el));

  const heroImage = document.querySelector<HTMLElement>('[data-parallax]');
  if (heroImage && window.matchMedia('(min-width: 900px)').matches) {
    window.addEventListener(
      'scroll',
      () => {
        const offset = Math.min(window.scrollY * 0.12, 48);
        heroImage.style.transform = `scale(1.04) translateY(${offset}px)`;
      },
      { passive: true },
    );
  }

  const counters = document.querySelectorAll<HTMLElement>('[data-count]');
  const countObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        const target = Number(el.dataset.count ?? '0');
        const duration = 900;
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          el.textContent = Math.round(target * progress).toLocaleString();
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        countObserver.unobserve(el);
      }
    },
    { threshold: 0.4 },
  );
  counters.forEach((el) => countObserver.observe(el));
}

const tabList = document.querySelector<HTMLElement>('[data-peace-tabs]');
if (tabList) {
  const tabs = Array.from(tabList.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls') ?? ''));

  function activate(index: number) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i]?.toggleAttribute('hidden', !selected);
    });
    tabs[index]?.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        activate((index + 1) % tabs.length);
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        activate((index - 1 + tabs.length) % tabs.length);
      }
      if (event.key === 'Home') {
        event.preventDefault();
        activate(0);
      }
      if (event.key === 'End') {
        event.preventDefault();
        activate(tabs.length - 1);
      }
    });
  });
}

const lightbox = document.querySelector<HTMLElement>('[data-lightbox]');
const lightboxImage = document.querySelector<HTMLImageElement>('[data-lightbox-image]');
const lightboxCaption = document.querySelector<HTMLElement>('[data-lightbox-caption]');
const galleryButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-gallery-item]'));
let galleryIndex = 0;
let lastFocus: HTMLElement | null = null;

function showGallery(index: number) {
  if (!lightbox || !lightboxImage || galleryButtons.length === 0) return;
  galleryIndex = (index + galleryButtons.length) % galleryButtons.length;
  const button = galleryButtons[galleryIndex];
  lightboxImage.src = button.dataset.full ?? '';
  lightboxImage.alt = button.dataset.alt ?? '';
  if (lightboxCaption) lightboxCaption.textContent = button.dataset.caption ?? '';
  lightbox.classList.add('is-open');
  lightbox.querySelector<HTMLButtonElement>('[data-lightbox-close]')?.focus();
}

galleryButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    lastFocus = button;
    showGallery(index);
  });
});

document.querySelector('[data-lightbox-close]')?.addEventListener('click', () => {
  lightbox?.classList.remove('is-open');
  lastFocus?.focus();
});
document.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => showGallery(galleryIndex - 1));
document.querySelector('[data-lightbox-next]')?.addEventListener('click', () => showGallery(galleryIndex + 1));

document.addEventListener('keydown', (event) => {
  if (!lightbox?.classList.contains('is-open')) return;
  if (event.key === 'Escape') {
    lightbox.classList.remove('is-open');
    lastFocus?.focus();
  }
  if (event.key === 'ArrowLeft') showGallery(galleryIndex - 1);
  if (event.key === 'ArrowRight') showGallery(galleryIndex + 1);
});
