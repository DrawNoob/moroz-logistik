(() => {
  const path = window.location.pathname.toLowerCase();
  const isSubpage = path.includes('/pages/');
  const rootPrefix = isSubpage ? '..' : '.';
  const homeHref = isSubpage ? '../' : '/';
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
  if (!document.getElementById('siteFaqMount') && footerMount) {
    footerMount.insertAdjacentHTML(
      'beforebegin',
      `
      <section class="section site-faq" id="siteFaqMount" data-reveal>
        <div class="wrap">
          <div class="section-head">
            <p>FAQ Entsorgung</p>
            <h2>Haufige Fragen zur Entsorgung</h2>
          </div>
          <div class="faq-list" id="faqList">
            <article class="faq-item">
              <button class="faq-question" type="button" aria-expanded="false">
                Wie schnell ist ein Entsorgungstermin moglich?
                <span aria-hidden="true">+</span>
              </button>
              <div class="faq-answer">
                <p>Oft sind kurzfristige Termine moglich. Nach Ihrer Anfrage melden wir uns schnell zur Terminbestatigung.</p>
              </div>
            </article>
            <article class="faq-item">
              <button class="faq-question" type="button" aria-expanded="false">
                Was kostet eine Entsorgung?
                <span aria-hidden="true">+</span>
              </button>
              <div class="faq-answer">
                <p>Der Preis hangt von Volumen, Etage, Zugang und Material ab. Sie erhalten vorab ein klares Angebot ohne versteckte Kosten.</p>
              </div>
            </article>
            <article class="faq-item">
              <button class="faq-question" type="button" aria-expanded="false">
                Entsorgen Sie auch Keller, Dachboden und Nachlass?
                <span aria-hidden="true">+</span>
              </button>
              <div class="faq-answer">
                <p>Ja. Wir ubernehmen komplette Entrumpelungen inkl. Sortierung, Abtransport und fachgerechter Entsorgung.</p>
              </div>
            </article>
            <article class="faq-item">
              <button class="faq-question" type="button" aria-expanded="false">
                Entsorgen Sie auch fur Firmen und Gewerbe?
                <span aria-hidden="true">+</span>
              </button>
              <div class="faq-answer">
                <p>Ja, wir entsorgen auch Buros, Lager und Gewerbeflachen und planen Termine so, dass Ihr Betrieb weiterlaufen kann.</p>
              </div>
            </article>
            <article class="faq-item">
              <button class="faq-question" type="button" aria-expanded="false">
                Arbeiten Sie nur in Frankfurt?
                <span aria-hidden="true">+</span>
              </button>
              <div class="faq-answer">
                <p>Unser Fokus ist Frankfurt am Main und Umgebung. Fur angrenzende Gebiete bieten wir Entsorgung nach Absprache an.</p>
              </div>
            </article>
          </div>
          <div class="faq-links">
            <a href="${pagesPrefix}/umzuge.html">Umzugsservice</a>
            <a href="${pagesPrefix}/entsorgung.html">Entsorgung</a>
            <a href="${pagesPrefix}/wohnung.html">Wohnungsruckfuhrung</a>
            <a href="${pagesPrefix}/reparatur.html">Reparaturservice</a>
            <a href="${pagesPrefix}/contact-us.html">Kontakt</a>
          </div>
        </div>
      </section>
      `
    );
  }

  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer" data-reveal>
        <div class="wrap footer-grid">
          <div class="footer-brand-col">
            <a class="footer-brand" href="${homeHref}" aria-label="Zur Startseite">
              <img src="${rootPrefix}/assets/main-logo.webp" alt="Moroz Logistik">
            </a>
            <p>Umzuge, Entruempelung und Entsorgung in Frankfurt am Main und Umgebung.</p>
            <a class="footer-action js-open-lead-form" href="#lead-form">Kostenlose Anfrage</a>
          </div>
          <nav class="footer-nav-col" aria-label="Footer Navigation">
            <h4>Navigation</h4>
            <a href="${homeHref}#about">Uber uns</a>
            <a href="${homeHref}#services">Leistungen</a>
            <a href="${homeHref}#gallery">Galerie</a>
            <a href="${pagesPrefix}/contact-us.html">Kontakt</a>
          </nav>
          <div class="footer-contact-col">
            <h4>Kontakt</h4>
            <a href="tel:+4915731344930">+49 157 31344930</a>
            <a href="mailto:MorozLogistik@gmail.com">MorozLogistik@gmail.com</a>
            <a href="https://maps.app.goo.gl/3iskuomr4TjrBiTU9" target="_blank" rel="noopener">Baumertstrasse 17, 60386 Frankfurt am Main</a>
            <div class="footer-badges">
              <span>24/7 erreichbar</span>
              <span>Frankfurt & Umgebung</span>
            </div>
          </div>
        </div>
        <div class="wrap footer-bottom">
          <span>&copy; ${new Date().getFullYear()} Moroz Logistik</span>
          <div class="footer-legal">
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
