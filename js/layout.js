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
})();
