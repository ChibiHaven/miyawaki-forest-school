// Native HTML POST to a hidden iframe avoids cross-origin fetch/CORS problems.
// Only a matching receipt from the deployed Apps Script reports a successful save.

const allowedSiteOrigins = new Set([
  'https://miyawakiforestschool.com',
  'https://www.miyawakiforestschool.com',
]);

export function isGoogleReceiptOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    return url.origin === origin && url.protocol === 'https:' && !url.port &&
      (url.hostname === 'script.google.com' ||
       url.hostname === 'script.googleusercontent.com' ||
       /^[a-z0-9-]+-script\.googleusercontent\.com$/.test(url.hostname));
  } catch {
    return false;
  }
}

export function initContactForm(form: HTMLFormElement) {
  const send = form.querySelector<HTMLButtonElement>('[data-contact-send]');
  const fields = form.querySelector<HTMLFieldSetElement>('[data-contact-fields]');
  const status = form.querySelector<HTMLElement>('[data-contact-status]');
  const id = form.querySelector<HTMLInputElement>('input[name="requestId"]');
  if (!send || !fields || !status || !id) return;
  if (form.dataset.ready === 'true') return;
  form.dataset.ready = 'true';

  const show = (message: string, state: 'success' | 'error' | 'info') => {
    status.hidden = false;
    status.textContent = message;
    status.dataset.state = state;
  };

  if (!allowedSiteOrigins.has(location.origin) || !window.crypto?.randomUUID) {
    form.addEventListener('submit', (event) => event.preventDefault());
    show(form.dataset.preview || '', 'info');
    return;
  }
  send.disabled = false;
  let pending = false;
  let timer: number | undefined;

  const release = () => {
    if (timer !== undefined) window.clearTimeout(timer);
    timer = undefined;
    pending = false;
    fields.inert = false;
    form.removeAttribute('aria-busy');
    send.disabled = false;
    send.textContent = form.dataset.send || '';
  };

  // If a request times out, keep the same UUID until a field changes.
  // The backend will acknowledge an already-saved UUID instead of creating a duplicate.
  form.addEventListener('input', () => {
    if (!pending) id.value = '';
  });

  form.addEventListener('submit', (event) => {
    if (pending) {
      event.preventDefault();
      return;
    }
    if (!form.checkValidity()) {
      event.preventDefault();
      form.reportValidity();
      return;
    }
    if (!id.value) id.value = window.crypto.randomUUID();
    pending = true;
    // Inert does not mark controls disabled, so native FormData includes the values.
    fields.inert = true;
    form.setAttribute('aria-busy', 'true');
    send.disabled = true;
    send.textContent = form.dataset.sending || '';
    show(form.dataset.sending || '', 'info');
    timer = window.setTimeout(() => {
      release();
      show(form.dataset.timeout || '', 'error');
    }, 45000);
  });

  window.addEventListener('message', (event: MessageEvent) => {
    if (!isGoogleReceiptOrigin(event.origin) || !id.value) return;
    const data = event.data;
    if (!data || typeof data !== 'object' ||
        data.type !== 'mfs-contact-result' ||
        data.requestId !== id.value) return;

    release();
    if (data.ok === true &&
        typeof data.reference === 'string' &&
        data.reference === 'MFS-' + id.value.replace(/-/g, '').toUpperCase()) {
      const reference = data.reference;
      form.reset();
      id.value = '';
      show(`${form.dataset.success || ''}\n${form.dataset.reference || ''}: ${reference}`, 'success');
    } else {
      const busy = data.code === 'busy' || data.code === 'try-later';
      show((busy ? form.dataset.busy : form.dataset.error) || '', 'error');
    }
  });
}
