document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

// The hero is decorative and carries no audio. Use the poster until playback
// actually begins, and respect motion and data-saving preferences.
const heroVideo = document.querySelector<HTMLVideoElement>('[data-hero-video]');
const heroToggle = document.querySelector<HTMLButtonElement>('[data-hero-toggle]');
if (heroVideo && heroToggle && heroVideo.dataset.src) {
  const video = heroVideo;
  const button = heroToggle;
  const refresh = () => {
    button.textContent = video.paused ? (button.dataset.playLabel ?? '') : (button.dataset.pauseLabel ?? '');
  };
  const play = async () => {
    if (!video.getAttribute('src')) video.src = video.dataset.src ?? '';
    video.muted = true;
    try {
      await video.play();
    } catch {
      refresh();
    }
  };
  video.addEventListener('playing', () => {
    video.classList.add('is-playing');
    refresh();
  });
  video.addEventListener('pause', refresh);
  video.addEventListener('error', () => {
    video.classList.remove('is-playing');
    button.hidden = true;
  });
  button.hidden = false;
  refresh();
  button.addEventListener('click', () => {
    if (video.paused) void play();
    else video.pause();
  });
  if (!reduceMotion && !saveData) void play();
}

const header = document.querySelector<HTMLElement>('[data-header]');
const overlay = header?.dataset.overlay === 'true';

// Keep a decorative reading-progress indicator in the shared sticky header.
const scrollProgress = header?.querySelector<HTMLElement>('[data-scroll-progress]');
const scrollProgressFill = scrollProgress?.querySelector<HTMLElement>('[data-scroll-progress-fill]');
if (scrollProgress && scrollProgressFill) {
  const syncScrollProgress = () => {
    const root = document.scrollingElement ?? document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    scrollProgress.hidden = max <= 0;
    const progress = max > 0 ? Math.min(1, Math.max(0, root.scrollTop / max)) : 0;
    scrollProgressFill.style.transform = `scaleX(${progress})`;
  };
  let queued = false;
  const scheduleScrollProgress = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => {
      queued = false;
      syncScrollProgress();
    });
  };
  syncScrollProgress();
  window.addEventListener('scroll', scheduleScrollProgress, { passive: true });
  window.addEventListener('resize', scheduleScrollProgress, { passive: true });
  window.addEventListener('pageshow', scheduleScrollProgress);
  window.addEventListener('load', scheduleScrollProgress);
  if ('ResizeObserver' in window) {
    const contentObserver = new ResizeObserver(scheduleScrollProgress);
    contentObserver.observe(document.body);
    contentObserver.observe(document.documentElement);
  }
}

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

// Keep anchor links and the immersive home banner clear of the actual header,
// including translated navigation labels and browser text zoom.
function syncHeaderOffset() {
  if (header && toggle?.getAttribute('aria-expanded') !== 'true') {
    document.documentElement.style.setProperty('--header-offset', `${Math.ceil(header.getBoundingClientRect().height)}px`);
  }
}
syncHeaderOffset();
window.addEventListener('resize', syncHeaderOffset, { passive: true });
if (header && 'ResizeObserver' in window) {
  const headerObserver = new ResizeObserver(syncHeaderOffset);
  headerObserver.observe(header);
}

const backToTop = document.querySelector<HTMLButtonElement>('[data-back-to-top]');
if (backToTop) {
  const syncBackToTop = () => {
    const show = window.scrollY > Math.max(360, window.innerHeight * 0.75);
    if (!show && document.activeElement === backToTop) {
      header?.querySelector<HTMLAnchorElement>('.brand')?.focus({ preventScroll: true });
    }
    backToTop.hidden = !show;
  };
  syncBackToTop();
  window.addEventListener('scroll', syncBackToTop, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
}

toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  menu?.classList.toggle('is-open', !open);
  if (open) requestAnimationFrame(syncHeaderOffset);
  if (open) {
    document.querySelectorAll<HTMLElement>('[data-nav-dropdown]').forEach((root) => {
      root.classList.remove('is-open');
      root.querySelector('[data-nav-dropdown-toggle]')?.setAttribute('aria-expanded', 'false');
      root.querySelector('[data-nav-dropdown-menu]')?.setAttribute('hidden', '');
    });
  }
  if (menuLabel) {
    menuLabel.textContent = open
      ? (toggle.dataset.openLabel ?? menuLabel.textContent)
      : (toggle.dataset.closeLabel ?? menuLabel.textContent);
  }
});

const dropdowns = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-dropdown]'));

function closeDropdown(root: HTMLElement) {
  const button = root.querySelector<HTMLButtonElement>('[data-nav-dropdown-toggle]');
  const panel = root.querySelector<HTMLElement>('[data-nav-dropdown-menu]');
  root.classList.remove('is-open');
  button?.setAttribute('aria-expanded', 'false');
  panel?.setAttribute('hidden', '');
}

function openDropdown(root: HTMLElement, focusFirst = false) {
  dropdowns.forEach((other) => {
    if (other !== root) closeDropdown(other);
  });
  const button = root.querySelector<HTMLButtonElement>('[data-nav-dropdown-toggle]');
  const panel = root.querySelector<HTMLElement>('[data-nav-dropdown-menu]');
  root.classList.add('is-open');
  button?.setAttribute('aria-expanded', 'true');
  panel?.removeAttribute('hidden');
  if (focusFirst) {
    panel?.querySelector<HTMLAnchorElement>('a')?.focus();
  }
}

function dropdownLinks(root: HTMLElement): HTMLAnchorElement[] {
  return Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-nav-dropdown-menu] a'));
}

dropdowns.forEach((root) => {
  const button = root.querySelector<HTMLButtonElement>('[data-nav-dropdown-toggle]');
  const parentLink = root.querySelector<HTMLAnchorElement>('[data-nav-dropdown-link]');
  const panel = root.querySelector<HTMLElement>('[data-nav-dropdown-menu]');
  if (!button || !panel) return;

  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    if (open) closeDropdown(root);
    else openDropdown(root);
  });

  const openFromKeyboard = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openDropdown(root, true);
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      openDropdown(root);
      const links = dropdownLinks(root);
      links[links.length - 1]?.focus();
    }
  };

  button.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') return;
    openFromKeyboard(event);
  });

  parentLink?.addEventListener('keydown', (event) => {
    openFromKeyboard(event);
  });

  panel.addEventListener('keydown', (event) => {
    const links = dropdownLinks(root);
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      links[(index + 1) % links.length]?.focus();
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      links[(index - 1 + links.length) % links.length]?.focus();
    }
    if (event.key === 'Home') {
      event.preventDefault();
      links[0]?.focus();
    }
    if (event.key === 'End') {
      event.preventDefault();
      links[links.length - 1]?.focus();
    }
  });

  root.addEventListener('mouseenter', () => {
    if (window.matchMedia('(min-width: 1100px)').matches && root.closest('.nav-desktop')) {
      openDropdown(root);
    }
  });
  root.addEventListener('mouseleave', () => {
    if (window.matchMedia('(min-width: 1100px)').matches && root.closest('.nav-desktop')) {
      closeDropdown(root);
    }
  });

  root.addEventListener('focusout', (event) => {
    const next = event.relatedTarget as Node | null;
    if (!next || !root.contains(next)) closeDropdown(root);
  });
});

document.addEventListener('click', (event) => {
  const target = event.target as Node | null;
  dropdowns.forEach((root) => {
    if (target && !root.contains(target)) closeDropdown(root);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const openDropdownRoot = dropdowns.find((root) => root.classList.contains('is-open'));
  if (openDropdownRoot) {
    closeDropdown(openDropdownRoot);
    openDropdownRoot.querySelector<HTMLButtonElement>('[data-nav-dropdown-toggle]')?.focus();
    return;
  }
  if (toggle?.getAttribute('aria-expanded') === 'true') {
    toggle.click();
    toggle.focus();
  }
});

function closeMobileMenu() {
  if (toggle?.getAttribute('aria-expanded') === 'true') {
    toggle.click();
  }
}

function instructorsSection(): HTMLElement | null {
  return document.getElementById('instructors');
}

function scrollToInstructors(smooth: boolean) {
  const section = instructorsSection();
  if (!section) return;
  const headerOffset = header?.getBoundingClientRect().height ?? 0;
  const top = Math.max(0, section.getBoundingClientRect().top + window.scrollY - headerOffset - 16);
  window.scrollTo({
    top,
    behavior: smooth && !reduceMotion ? 'smooth' : 'auto',
  });
}

function instructorsHref(href: string): boolean {
  try {
    return new URL(href, window.location.href).hash === '#instructors';
  } catch {
    return false;
  }
}

document.querySelectorAll<HTMLAnchorElement>('a[href*="#instructors"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!instructorsHref(link.href) || !instructorsSection()) return;
    const next = new URL(link.href, window.location.href);
    if (next.pathname !== window.location.pathname) return;
    event.preventDefault();
    closeMobileMenu();
    dropdowns.forEach((root) => closeDropdown(root));
    if (window.location.hash !== '#instructors') {
      history.pushState(null, '', '#instructors');
    }
    scrollToInstructors(true);
  });
});

if (window.location.hash === '#instructors') {
  requestAnimationFrame(() => scrollToInstructors(true));
}

function syncLocaleSwitchHash() {
  document.querySelectorAll<HTMLAnchorElement>('.lang-switch a').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    const url = new URL(href, window.location.href);
    url.hash = window.location.hash;
    link.setAttribute('href', `${url.pathname}${url.search}${url.hash}`);
  });
}

syncLocaleSwitchHash();
document.querySelectorAll<HTMLAnchorElement>('.lang-switch a').forEach((link) => {
  link.addEventListener('focus', syncLocaleSwitchHash);
  link.addEventListener('pointerdown', syncLocaleSwitchHash);
});

window.addEventListener('hashchange', () => {
  if (window.location.hash === '#instructors') scrollToInstructors(true);
  syncLocaleSwitchHash();
});

if (!reduceMotion && !saveData && 'IntersectionObserver' in window) {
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
    { threshold: 0, rootMargin: '0px 0px -4% 0px' },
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
