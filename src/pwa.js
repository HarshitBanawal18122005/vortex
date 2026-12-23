// Service worker registration + "Install app" button (Chrome/Edge/Android
// install prompt, or Share -> Add to Home Screen instructions on iOS Safari).
export function setupPWA() {
  if (import.meta.env.PROD) {
    window.addEventListener('load', () => {
      // can throw synchronously in sandboxed iframes: never let that break the app
      try {
        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
            // browsers can put off their own update check for a long time, so ask
            // on every launch (rejects when offline, which is fine)
            .then((reg) => { if (reg.active) reg.update().catch(() => {}); })
            .catch((err) => console.warn('SW registration failed', err));
        }
      } catch (err) { console.warn('Service worker unavailable', err); }
    });
  }

  const btn = document.getElementById('install');
  const hint = document.getElementById('ios-hint');
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone) { document.documentElement.classList.add('standalone'); return; }

  const show = () => { btn.hidden = false; requestAnimationFrame(() => btn.classList.add('show')); };
  const hide = () => { btn.classList.remove('show'); setTimeout(() => { btn.hidden = true; btn.disabled = false; }, 300); };

  // iOS Safari has no install prompt: explain Add to Home Screen instead
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1);
  const isSafari = isIOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  if (isSafari) {
    show();
    btn.addEventListener('click', () => { hint.hidden = !hint.hidden; });
    document.getElementById('ios-hint-close').addEventListener('click', () => { hint.hidden = true; });
    return;
  }

  let deferred = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e;
    show();
  });
  btn.addEventListener('click', async () => {
    if (!deferred) return;
    btn.disabled = true;
    deferred.prompt();
    await deferred.userChoice;
    deferred = null;
    hide();
  });
  window.addEventListener('appinstalled', hide);
}
