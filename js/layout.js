(() => {
  const path = window.location.pathname.toLowerCase();
  const isSubpage = path.includes('/pages/');
  const rootPrefix = isSubpage ? '..' : '.';
  const homeHref = isSubpage ? '../index.html' : './index.html';
  const pagesPrefix = isSubpage ? '.' : './pages';

  const headerMount = document.getElementById('siteHeaderMount');
  if (headerMount) {
    headerMount.innerHTML = `
      <header class="site-header" data-reveal>
        <div class="wrap nav-wrap">
          <a class="brand" href="${homeHref}">
            <img src="${rootPrefix}/assets/main-logo.webp" alt="Moroz Logistik">
          </a>
          <nav class="desktop-nav">
            <a href="${homeHref}#about">Uber uns</a>
            <a href="${homeHref}#services">Leistungen</a>
            <a href="${homeHref}#gallery">Galerie</a>
            <a href="${pagesPrefix}/contact-us.html">Kontakt</a>
          </nav>
          <a class="quick-cta js-open-lead-form" href="#lead-form">Schnellanfrage</a>
          <a class="phone-cta" href="tel:+4915731344930">+49 157 31344930</a>
          <button
            class="mobile-menu-btn"
            id="mobileMenuBtn"
            type="button"
            aria-label="Navigation offnen"
            aria-expanded="false"
            aria-controls="mobileDrawer"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
        <nav class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
          <button class="mobile-drawer-close" id="mobileDrawerClose" type="button" aria-label="Navigation schliessen">&times;</button>
          <a href="${homeHref}#about">Uber uns</a>
          <a href="${homeHref}#services">Leistungen</a>
          <a href="${homeHref}#gallery">Galerie</a>
          <a href="${pagesPrefix}/contact-us.html">Kontakt</a>
          <a class="mobile-drawer-cta js-open-lead-form" href="#lead-form">Schnellanfrage</a>
          <a class="mobile-drawer-phone" href="tel:+4915731344930">+49 157 31344930</a>
        </nav>
      </header>
    `;
  }

  const footerMount = document.getElementById('siteFooterMount');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer" data-reveal>
        <div class="wrap footer-grid">
          <a class="footer-brand" href="${homeHref}" aria-label="Zur Startseite">
            <img src="${rootPrefix}/assets/main-logo.webp" alt="Moroz Logistik">
          </a>
          <nav>
            <a href="${homeHref}#about">Uber uns</a>
            <a href="${homeHref}#services">Leistungen</a>
            <a href="${pagesPrefix}/contact-us.html">Kontakt</a>
          </nav>
          <div>
            <a href="tel:+4915731344930">+49 157 31344930</a>
            <a href="mailto:MorozLogistik@gmail.com">MorozLogistik@gmail.com</a>
            <a href="${pagesPrefix}/impressum.html">Impressum</a>
            <a href="${pagesPrefix}/datenschutz.html">Datenschutz</a>
          </div>
        </div>
      </footer>
    `;
  }

  if (!document.getElementById("leadPopup")) {
    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <button class="floating-cta js-open-lead-form" type="button" aria-label="Schnellanfrage offnen">
        <span class="floating-cta-dot" aria-hidden="true"></span>
        Kostenlose Anfrage
      </button>
      <div class="lead-popup" id="leadPopup" aria-hidden="true">
        <div class="lead-popup-overlay" data-lead-close></div>
        <div class="lead-popup-dialog" role="dialog" aria-modal="true" aria-labelledby="leadPopupTitle">
          <button class="lead-popup-close" type="button" aria-label="Popup schliessen" data-lead-close>&times;</button>
          <p class="lead-popup-kicker">Kostenlose Anfrage</p>
          <h3 id="leadPopupTitle">Ruckruf in kurzer Zeit</h3>
          <p class="lead-popup-sub">Hinterlassen Sie Ihre Daten. Wir kontaktieren Sie kurzfristig.</p>
          <form id="leadPopupForm" class="lead-popup-form">
            <label>
              <span>FullName</span>
              <input type="text" name="fullName" required>
            </label>
            <label>
              <span>Mobilnummer</span>
              <input type="tel" name="mobile" inputmode="numeric" pattern="[0-9]{8,15}" minlength="8" maxlength="15" required>
            </label>
            <label>
              <span>Kommentar</span>
              <textarea name="comment" rows="4" placeholder="Kurze Beschreibung Ihres Auftrags"></textarea>
            </label>
            <button type="submit">Anfrage senden</button>
          </form>
        </div>
      </div>
    `
    );
  }
})();
