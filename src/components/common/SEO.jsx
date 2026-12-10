import { useEffect } from 'react';
import { COMPANY } from '../../config/company';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SEO({
  title,
  description,
  path = '/',
  image = '/assets/hero/hero-vrf-villa.jpg',
  type = 'website',
  schema = null,
}) {
  const fullTitle = title ? `${title} | ${COMPANY.name}` : `${COMPANY.name} | ${COMPANY.tagline}`;
  const canonicalUrl = `${COMPANY.website}${path.startsWith('/') ? path : `/${path}`}`;
  const imageUrl = image.startsWith('http') ? image : `${COMPANY.website}${image}`;

  useEffect(() => {
    document.title = fullTitle;
    upsertMeta('name', 'description', description || COMPANY.positioning);
    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description || COMPANY.positioning);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:site_name', COMPANY.name);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description || COMPANY.positioning);
    upsertMeta('name', 'twitter:image', imageUrl);

    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'HVACBusiness',
      name: COMPANY.name,
      description: COMPANY.positioning,
      url: COMPANY.website,
      logo: `${COMPANY.website}${COMPANY.logo}`,
      email: COMPANY.email,
      telephone: [COMPANY.phones.primary, COMPANY.phones.secondary],
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${COMPANY.address.line1} ${COMPANY.address.line2}`,
        addressLocality: COMPANY.address.city,
        addressRegion: COMPANY.address.state,
        postalCode: COMPANY.address.pincode,
        addressCountry: 'IN',
      },
      areaServed: COMPANY.serviceAreas,
    };

    const payload = schema ? [orgSchema, ...(Array.isArray(schema) ? schema : [schema])] : [orgSchema];

    let script = document.getElementById('coolsaga-jsonld');
    if (!script) {
      script = document.createElement('script');
      script.id = 'coolsaga-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(payload);
  }, [fullTitle, description, canonicalUrl, imageUrl, type, schema]);

  return null;
}
