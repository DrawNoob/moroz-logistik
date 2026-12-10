import { site } from '@/config/site';
import type { FaqItem } from '@/data/faq';

type JsonLd = Record<string, unknown>;

export interface Breadcrumb {
  name: string;
  path: string;
}

export interface PageSchemaInput {
  url: string;
  name: string;
  description: string;
  pageType?: 'WebPage' | 'ContactPage';
  breadcrumbs?: Breadcrumb[];
  service?: { name: string; description: string };
  faq?: FaqItem[];
  extra?: JsonLd[];
}

const ids = {
  website: `${site.url}/#website`,
  organization: `${site.url}/#organization`,
  business: `${site.url}/#localbusiness`,
};

const absolute = (path: string) => new URL(path, site.url).href;

const areaServed = [
  { '@type': 'City', name: site.areaServed[0] },
  ...site.areaServed.slice(1).map((name) => ({ '@type': 'AdministrativeArea', name })),
];

export function buildStructuredData(input: PageSchemaInput, logoUrl: string): JsonLd {
  const graph: JsonLd[] = [
    {
      '@type': 'WebSite',
      '@id': ids.website,
      url: site.url,
      name: site.name,
      inLanguage: site.lang,
    },
    {
      '@type': 'Organization',
      '@id': ids.organization,
      name: site.name,
      url: site.url,
      logo: logoUrl,
      email: site.email,
      telephone: site.phone.href.replace('tel:', ''),
    },
    {
      '@type': 'LocalBusiness',
      '@id': ids.business,
      name: site.name,
      description: site.defaultDescription,
      url: site.url,
      image: logoUrl,
      logo: logoUrl,
      telephone: site.phone.href.replace('tel:', ''),
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        postalCode: site.address.postalCode,
        addressLocality: site.address.city,
        addressCountry: site.address.country,
      },
      areaServed,
      parentOrganization: { '@id': ids.organization },
    },
    {
      '@type': input.pageType ?? 'WebPage',
      '@id': `${input.url}#webpage`,
      url: input.url,
      name: input.name,
      description: input.description,
      isPartOf: { '@id': ids.website },
      about: { '@id': ids.business },
      inLanguage: site.lang,
    },
  ];

  if (input.service) {
    graph.push({
      '@type': 'Service',
      name: input.service.name,
      description: input.service.description,
      provider: { '@id': ids.business },
      areaServed,
      url: input.url,
    });
  }

  if (input.breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: input.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absolute(crumb.path),
      })),
    });
  }

  if (input.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${input.url}#faq`,
      mainEntity: input.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  if (input.extra) graph.push(...input.extra);

  return { '@context': 'https://schema.org', '@graph': graph };
}
