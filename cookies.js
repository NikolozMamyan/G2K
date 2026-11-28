(() => {
  const storageKey = 'g2k-cookie-consent';
  const duration = 180 * 24 * 60 * 60 * 1000;
  const banner = document.createElement('section');
  banner.id = 'cookie-banner';
  banner.className = 'cookie-banner';
  banner.hidden = true;
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-labelledby', 'cookie-title');
  banner.setAttribute('aria-describedby', 'cookie-description');
  banner.innerHTML = `
    <div class="cookie-heading"><span class="cookie-symbol" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20.5 13a5.5 5.5 0 0 1-6-6 4.5 4.5 0 0 1-5-4.3A9.3 9.3 0 1 0 20.5 13Z"/><circle cx="8" cy="10" r=".7"/><circle cx="12" cy="16" r=".7"/><circle cx="6.5" cy="16" r=".7"/></svg></span><div><small>VOTRE CONFIDENTIALITÉ</small><h2 id="cookie-title" tabindex="-1">Votre choix de cookies.</h2></div></div>
    <p id="cookie-description">Ce site mémorise votre choix. Aucun cookie publicitaire ou de mesure d’audience n’est utilisé.</p>
    <div class="cookie-actions"><button class="cookie-button" type="button" data-cookie-choice="rejected">Refuser</button><button class="cookie-button" type="button" data-cookie-choice="accepted">Accepter</button></div>
    <a class="cookie-link" href="confidentialite.html#cookies">En savoir plus</a>`;
  const status = document.createElement('p');
  status.className = 'cookie-status';
  status.setAttribute('role', 'status');
  document.body.append(banner, status);
  let settingsOpener = null;

  const showBanner = (focus = false) => {
    banner.hidden = false;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      banner.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 280, easing: 'ease-out' });
    }
    if (focus) banner.querySelector('h2').focus({ preventScroll: true });
  };

  let saved = null;
  try {
    const value = JSON.parse(localStorage.getItem(storageKey));
    if (value && ['accepted', 'rejected'].includes(value.choice) && value.expiresAt > Date.now()) saved = value;
  } catch {
    saved = null;
  }

  banner.querySelectorAll('[data-cookie-choice]').forEach(button => {
    button.addEventListener('click', () => {
      try {
        localStorage.setItem(storageKey, JSON.stringify({ choice: button.dataset.cookieChoice, expiresAt: Date.now() + duration }));
        status.textContent = 'Votre choix a été enregistré.';
      } catch {
        status.textContent = 'Votre choix est appliqué pour cette visite.';
      }
      banner.hidden = true;
      settingsOpener?.focus({ preventScroll: true });
    });
  });

  document.querySelectorAll('.footer-bottom nav, .foot-bot nav').forEach(navigation => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cookie-settings';
    button.textContent = 'Gérer les cookies';
    button.setAttribute('aria-controls', 'cookie-banner');
    button.addEventListener('click', () => {
      settingsOpener = button;
      showBanner(true);
    });
    navigation.append(button);
  });

  const openFromHash = () => {
    if (location.hash !== '#preferences-cookies') return false;
    showBanner(true);
    const url = new URL(location.href);
    url.hash = '';
    history.replaceState(history.state, '', url.href);
    return true;
  };
  document.querySelectorAll('[data-open-cookies]').forEach(opener => {
    opener.setAttribute('aria-controls', 'cookie-banner');
    opener.addEventListener('click', event => {
      event.preventDefault();
      settingsOpener = opener;
      showBanner(true);
    });
  });
  window.addEventListener('hashchange', openFromHash);
  if (!openFromHash() && !saved) showBanner();
})();
