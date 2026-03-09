(() => {
  const siteUrl = "https://moroz-logistik.com";
  const pathname = (window.location.pathname || "/").toLowerCase();
  const path = pathname.endsWith("/") ? `${pathname}index.html` : pathname;

  const orgId = `${siteUrl}/#organization`;
  const businessId = `${siteUrl}/#localbusiness`;
  const websiteId = `${siteUrl}/#website`;

  const toUrl = (p) => `${siteUrl}${p.startsWith("/") ? p : `/${p}`}`;

  const organization = {
    "@type": "Organization",
    "@id": orgId,
    name: "Moroz Logistik",
    url: siteUrl,
    logo: toUrl("/assets/main-logo.webp"),
    email: "mailto:MorozLogistik@gmail.com",
    telephone: "+49 157 31344930"
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl,
    name: "Moroz Logistik",
    inLanguage: "de"
  };

  const localBusiness = {
    "@type": "LocalBusiness",
    "@id": businessId,
    name: "Moroz Logistik",
    url: siteUrl,
    image: toUrl("/assets/moroz.webp"),
    telephone: "+49 157 31344930",
    email: "mailto:MorozLogistik@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Baumertstrasse 17",
      postalCode: "60386",
      addressLocality: "Frankfurt am Main",
      addressCountry: "DE"
    },
    areaServed: [
      { "@type": "City", name: "Frankfurt am Main" },
      { "@type": "AdministrativeArea", name: "Rhein-Main-Gebiet" },
      { "@type": "AdministrativeArea", name: "Landkreis Offenbach" }
    ],
    sameAs: []
  };

  const faqEntities = [
    {
      "@type": "Question",
      name: "Wie schnell erhalten wir eine Ruckmeldung?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In der Regel melden wir uns kurzfristig nach Eingang Ihrer Anfrage und besprechen den passenden Termin mit Ihnen."
      }
    },
    {
      "@type": "Question",
      name: "Arbeiten Sie nur in Frankfurt?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Unser Schwerpunkt ist Frankfurt am Main, das Rhein-Main-Gebiet und der Landkreis Offenbach. Auf Anfrage fahren wir auch weitere Strecken."
      }
    },
    {
      "@type": "Question",
      name: "Welche Leistungen bietet Moroz Logistik an?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Wir bieten Umzuge, Entrumpelung, Entsorgung, Wohnungsruckfuhrung sowie zusatzliche Reparatur- und Wochenendtermine."
      }
    },
    {
      "@type": "Question",
      name: "Gibt es auch Termine am Wochenende?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ja, wir bieten flexible und kurzfristige Termine auch am Wochenende an, wenn es fur Ihren Auftrag notwendig ist."
      }
    },
    {
      "@type": "Question",
      name: "Wie erreichen wir Sie am schnellsten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Am schnellsten per Telefon unter +49 157 31344930 oder uber die Anfrageformulare auf der Website."
      }
    }
  ];

  const pageDefs = {
    "/index.html": {
      type: "WebPage",
      name: "Moroz Logistik - Umzuge und Entrumpelungen in Frankfurt",
      description: "Umzuege, Entruempelung und Haushaltsaufloesungen in Frankfurt und Umgebung.",
      breadcrumb: [{ name: "Startseite", path: "/" }],
      extra: [
        {
          "@type": "OfferCatalog",
          "@id": `${siteUrl}/#services`,
          name: "Leistungen",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Umzuege" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Entsorgung" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wohnungsrueckfuehrung" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Soziale Partnerschaften" } }
          ]
        }
      ]
    },
    "/pages/umzuge.html": {
      type: "Service",
      name: "Umzugsservice",
      description: "Professioneller Umzugsservice fuer privat und gewerblich in Frankfurt und Umgebung.",
      breadcrumb: [
        { name: "Startseite", path: "/" },
        { name: "Umzuege", path: "/pages/umzuge.html" }
      ]
    },
    "/pages/entsorgung.html": {
      type: "Service",
      name: "Entsorgung",
      description: "Fachgerechte und umweltfreundliche Entsorgung von Materialien und Sperrmuell.",
      breadcrumb: [
        { name: "Startseite", path: "/" },
        { name: "Entsorgung", path: "/pages/entsorgung.html" }
      ]
    },
    "/pages/wohnung.html": {
      type: "Service",
      name: "Wohnungsrueckfuehrung",
      description: "Rueckbau und Rueckfuehrung von Wohnungen in den urspruenglichen Zustand.",
      breadcrumb: [
        { name: "Startseite", path: "/" },
        { name: "Wohnungsrueckfuehrung", path: "/pages/wohnung.html" }
      ]
    },
    "/pages/sozialen.html": {
      type: "Service",
      name: "Soziale Partnerschaften",
      description: "Weitergabe gut erhaltener Gegenstaende an soziale Partner und Einrichtungen.",
      breadcrumb: [
        { name: "Startseite", path: "/" },
        { name: "Soziale Partner", path: "/pages/sozialen.html" }
      ]
    },
    "/pages/reparatur.html": {
      type: "Service",
      name: "Reparaturen",
      description: "Professionelle Reparaturarbeiten fuer Wohnung und Moebel.",
      breadcrumb: [
        { name: "Startseite", path: "/" },
        { name: "Reparaturen", path: "/pages/reparatur.html" }
      ]
    },
    "/pages/wochenende.html": {
      type: "Service",
      name: "Kurzfristige Termine",
      description: "Flexible Termine auch am Wochenende fuer Umzug und verwandte Leistungen.",
      breadcrumb: [
        { name: "Startseite", path: "/" },
        { name: "Wochenende Service", path: "/pages/wochenende.html" }
      ]
    },
    "/pages/frankfurt.html": {
      type: "Service",
      name: "Servicegebiet Frankfurt und Umgebung",
      description: "Leistungen im Rhein-Main-Gebiet, Landkreis Offenbach und weiteren Regionen.",
      breadcrumb: [
        { name: "Startseite", path: "/" },
        { name: "Frankfurt und Umgebung", path: "/pages/frankfurt.html" }
      ]
    },
    "/pages/contact-us.html": {
      type: "ContactPage",
      name: "Kontakt",
      description: "Kontaktieren Sie Moroz Logistik telefonisch oder per E-Mail.",
      breadcrumb: [
        { name: "Startseite", path: "/" },
        { name: "Kontakt", path: "/pages/contact-us.html" }
      ],
      extra: [
        {
          "@type": "ContactPoint",
          telephone: "+49 157 31344930",
          email: "MorozLogistik@gmail.com",
          contactType: "customer service",
          availableLanguage: ["de", "en", "uk"]
        }
      ]
    },
    "/pages/impressum.html": {
      type: "WebPage",
      name: "Impressum",
      description: "Rechtliche Angaben gemaess TMG von Moroz Logistik.",
      breadcrumb: [
        { name: "Startseite", path: "/" },
        { name: "Impressum", path: "/pages/impressum.html" }
      ]
    },
    "/pages/datenschutz.html": {
      type: "WebPage",
      name: "Datenschutzerklaerung",
      description: "Hinweise zur Verarbeitung personenbezogener Daten bei Moroz Logistik.",
      breadcrumb: [
        { name: "Startseite", path: "/" },
        { name: "Datenschutz", path: "/pages/datenschutz.html" }
      ]
    }
  };

  const resolvedKey = Object.keys(pageDefs).find((key) => path.endsWith(key)) || "/index.html";
  const pageDef = pageDefs[resolvedKey];
  const pageUrl = toUrl(resolvedKey === "/index.html" ? "/" : resolvedKey);
  const graph = [website, organization, localBusiness];

  const webPageNode = {
    "@type": pageDef.type === "Service" ? "WebPage" : pageDef.type,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: pageDef.name,
    description: pageDef.description,
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    inLanguage: "de"
  };
  graph.push(webPageNode);

  if (pageDef.type === "Service") {
    graph.push({
      "@type": "Service",
      name: pageDef.name,
      description: pageDef.description,
      provider: { "@id": businessId },
      areaServed: localBusiness.areaServed,
      url: pageUrl
    });
  }

  if (pageDef.extra) {
    graph.push(...pageDef.extra);
  }

  if (pageDef.breadcrumb && pageDef.breadcrumb.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: pageDef.breadcrumb.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: toUrl(item.path)
      }))
    });
  }

  graph.push({
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqEntities
  });

  const ldNode = document.createElement("script");
  ldNode.type = "application/ld+json";
  ldNode.text = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": graph
    },
    null,
    2
  );
  document.head.appendChild(ldNode);
})();
