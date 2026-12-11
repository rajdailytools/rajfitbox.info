import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export interface BreadcrumbSchemaItem {
  name: string;
  url: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  breadcrumbs?: BreadcrumbSchemaItem[];
  structuredData?: Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string | null) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!href) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  noIndex = false,
  publishedTime,
  modifiedTime,
  author,
  breadcrumbs,
  structuredData = [],
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    const canonicalUrl = canonicalPath
      ? `${SITE_CONFIG.siteUrl}${canonicalPath === '/' ? '/' : canonicalPath}`
      : null;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    upsertCanonical(noIndex ? null : canonicalUrl);

    upsertMeta('property', 'og:site_name', SITE_CONFIG.siteName);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    if (canonicalUrl && !noIndex) {
      upsertMeta('property', 'og:url', canonicalUrl);
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (ogType === 'article' && publishedTime) {
      upsertMeta('property', 'article:published_time', publishedTime);
    }
    if (ogType === 'article' && modifiedTime) {
      upsertMeta('property', 'article:modified_time', modifiedTime);
    }
    if (ogType === 'article' && author) {
      upsertMeta('property', 'article:author', author);
    }

    // Replace dynamically managed JSON-LD scripts cleanly
    document.head
      .querySelectorAll('script[data-rajfitbox-jsonld="true"]')
      .forEach((node) => node.remove());

    const schemas: Record<string, unknown>[] = [...structuredData];

    if (breadcrumbs && breadcrumbs.length > 0 && !noIndex) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      });
    }

    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-rajfitbox-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      document.head
        .querySelectorAll('script[data-rajfitbox-jsonld="true"]')
        .forEach((node) => node.remove());
    };
  }, [
    title,
    description,
    canonicalPath,
    ogType,
    noIndex,
    publishedTime,
    modifiedTime,
    author,
    breadcrumbs,
    structuredData,
  ]);

  return null;
}
