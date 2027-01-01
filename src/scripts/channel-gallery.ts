function isPlainActivation(event: MouseEvent): boolean {
  return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
}

// No HTML from a video provider is injected. Only the two known embed origins
// are allowed. The thumbnail and play links retain their source URLs.
function isSupportedEmbed(raw: string | undefined): raw is string {
  if (!raw) return false;
  try {
    const url = new URL(raw);
    return (url.origin === 'https://www.youtube-nocookie.com' && /^\/embed\/[\w-]{11}$/.test(url.pathname))
      || (url.origin === 'https://www.facebook.com' && url.pathname === '/plugins/video.php');
  } catch {
    return false;
  }
}

export function initChannelGalleries(): void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLElement>('[data-channel-gallery]').forEach((gallery) => {
    if (gallery.dataset.channelReady) return;
    const screen = gallery.querySelector<HTMLElement>('[data-channel-screen]');
    const cover = gallery.querySelector<HTMLElement>('[data-channel-cover]');
    const poster = gallery.querySelector<HTMLImageElement>('[data-channel-poster]');
    const play = gallery.querySelector<HTMLAnchorElement>('[data-channel-play]');
    const title = gallery.querySelector<HTMLElement>('[data-channel-title]');
    const source = gallery.querySelector<HTMLAnchorElement>('[data-channel-source]');
    const sourceLabel = gallery.querySelector<HTMLElement>('[data-channel-source-label]');
    const track = gallery.querySelector<HTMLElement>('[data-channel-track]');
    const previous = gallery.querySelector<HTMLButtonElement>('[data-channel-prev]');
    const next = gallery.querySelector<HTMLButtonElement>('[data-channel-next]');
    const items = Array.from(gallery.querySelectorAll<HTMLAnchorElement>('[data-channel-item]'));

    if (!screen || !cover || !poster || !play || !title || !source || !sourceLabel || !track || !previous || !next || items.length === 0) return;
    gallery.dataset.channelReady = 'true';

    let selected = items.find((item) => item.getAttribute('aria-current') === 'true') ?? items[0]!;
    let player: HTMLIFrameElement | null = null;

    function fallbackPoster() {
      const fallback = selected.dataset.thumbnail;
      // YouTube may not provide a max-resolution cover. Use the verified
      // hqdefault image rather than leave a broken placeholder on the page.
      if (fallback && poster!.getAttribute('src') !== fallback) {
        poster!.src = fallback;
      } else {
        poster!.hidden = true;
      }
    }
    poster.addEventListener('error', fallbackPoster);
    poster.addEventListener('load', () => {
      if (poster.naturalWidth < 320) fallbackPoster();
      else poster.hidden = false;
    });
    if (poster.complete && poster.naturalWidth < 320) fallbackPoster();

    for (const item of items) {
      const thumbnail = item.querySelector<HTMLImageElement>('img');
      if (!thumbnail) continue;
      const hideBrokenThumbnail = () => { thumbnail.hidden = true; };
      thumbnail.addEventListener('error', hideBrokenThumbnail);
      thumbnail.addEventListener('load', () => { if (thumbnail.naturalWidth < 200) hideBrokenThumbnail(); });
      if (thumbnail.complete && thumbnail.naturalWidth < 200) hideBrokenThumbnail();
      item.addEventListener('click', (event) => {
        if (!isPlainActivation(event)) return;
        event.preventDefault();
        if (selected === item) return;
        player?.remove();
        player = null;
        selected = item;
        for (const link of items) {
          if (link === selected) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        }

        const text = item.dataset.title ?? '';
        title.textContent = text;
        source.href = item.href;
        sourceLabel.textContent = item.dataset.sourceLabel ?? '';
        source.hidden = item.dataset.provider === 'Facebook';
        play.href = item.href;
        play.setAttribute('aria-label', `${play.dataset.playLabel ?? ''}: ${text}`);
        poster.hidden = false;
        poster.src = item.dataset.poster ?? item.dataset.thumbnail ?? '';
        cover.hidden = false;
      });
    }

    play.addEventListener('click', (event) => {
      const embedUrl = selected.dataset.embed;
      if (!isPlainActivation(event) || !isSupportedEmbed(embedUrl)) return;
      event.preventDefault();
      if (player) return;
      const iframe = document.createElement('iframe');
      iframe.title = selected.dataset.title ?? title.textContent ?? 'Video';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen; web-share';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.src = embedUrl;
      iframe.width = '960';
      iframe.height = '540';
      player = iframe;
      screen.append(iframe);
      cover.hidden = true;
      // Give keyboard users access to the actual player, not a hidden link.
      iframe.focus({ preventScroll: true });
    });

    function syncArrows() {
      const max = Math.max(0, track!.scrollWidth - track!.clientWidth);
      previous!.disabled = track!.scrollLeft <= 2;
      next!.disabled = track!.scrollLeft >= max - 2;
      previous!.hidden = max <= 2;
      next!.hidden = max <= 2;
    }

    function scrollByItem(direction: -1 | 1) {
      if (items.length < 2) return;
      const distance = Math.abs(items[1]!.getBoundingClientRect().left - items[0]!.getBoundingClientRect().left);
      track!.scrollBy({ left: direction * distance, behavior: reduceMotion ? 'auto' : 'smooth' });
    }

    previous.addEventListener('click', () => scrollByItem(-1));
    next.addEventListener('click', () => scrollByItem(1));
    track.addEventListener('scroll', syncArrows, { passive: true });
    window.addEventListener('resize', syncArrows, { passive: true });
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(syncArrows);
      observer.observe(track);
    }
    syncArrows();
  });
}
