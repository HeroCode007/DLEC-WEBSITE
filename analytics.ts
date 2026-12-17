// Small analytics layer. It does nothing until ANALYTICS in siteConfig.ts has
// a provider and an id. Then it loads that provider's script once and sends
// three events: quote_form_submit, call_click and whatsapp_click.
import { ANALYTICS } from './siteConfig';

type Props = Record<string, string>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: ((event: string, options?: { props?: Props }) => void) & { q?: unknown[] };
  }
}

const enabled = () =>
  typeof window !== 'undefined' && ANALYTICS.provider !== '' && ANALYTICS.id.trim() !== '';

export function trackEvent(name: string, props: Props = {}): void {
  if (!enabled()) return;
  if (ANALYTICS.provider === 'ga4') window.gtag?.('event', name, props);
  else window.plausible?.(name, { props });
}

function loadScript(src: string, attrs: Record<string, string> = {}) {
  const el = document.createElement('script');
  el.async = true;
  el.src = src;
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  document.head.appendChild(el);
}

let started = false;

export function initAnalytics(): void {
  if (started || !enabled()) return;
  started = true;
  const id = ANALYTICS.id.trim();

  if (ANALYTICS.provider === 'ga4') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', id);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
  } else {
    // Queue events sent before the script arrives.
    const q: unknown[] = [];
    window.plausible = Object.assign((...args: unknown[]) => { q.push(args); }, { q });
    loadScript('https://plausible.io/js/script.js', { 'data-domain': id });
  }

  // One listener for every call and WhatsApp link on the site.
  document.addEventListener('click', (e) => {
    const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!link) return;
    const href = link.getAttribute('href') ?? '';
    const page = window.location.pathname;
    if (href.startsWith('tel:')) trackEvent('call_click', { page });
    else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackEvent('whatsapp_click', { page });
  }, { capture: true });
}
