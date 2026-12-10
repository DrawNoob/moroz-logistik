const STORAGE_KEY = 'ml-cookie-consent';
type Consent = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

function saveConsent(value: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* storage unavailable – consent applies to this page view only */
  }
}

let analyticsLoaded = false;

function loadAnalytics(id: string) {
  if (analyticsLoaded) return;
  analyticsLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the `arguments` object, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(script);
}

export function initConsent() {
  const banner = document.querySelector<HTMLElement>('[data-cookie-banner]');
  const gaId = banner?.dataset['gaId'];
  if (!banner || !gaId) return;

  const apply = (value: Consent) => {
    if (value === 'granted') loadAnalytics(gaId);
  };

  const stored = readConsent();
  if (stored) apply(stored);
  else banner.hidden = false;

  banner.querySelectorAll<HTMLButtonElement>('[data-cookie-choice]').forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset['cookieChoice'] as Consent;
      saveConsent(value);
      banner.hidden = true;
      if (value === 'denied' && analyticsLoaded) {
        // Revoking after GA was loaded: reload so the script is gone.
        window.location.reload();
        return;
      }
      apply(value);
    });
  });

  document.querySelectorAll('[data-cookie-settings]').forEach((button) =>
    button.addEventListener('click', () => {
      banner.hidden = false;
    }),
  );
}
