import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../src/data/siteConfig';
import { STATIC_SITE_PAGES } from '../src/data/sitePages';
import { CATEGORIES } from '../src/data/categories';
import { getPublishedTutorials, getTutorialsByCategory } from '../src/data/tutorials';

interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeCanonicalUrl(routePath: string): string {
  if (!routePath || routePath === '/') {
    return `${BASE_URL}/`;
  }
  const cleanPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${BASE_URL}${cleanPath.replace(/\/+$/, '')}`;
}

function isValidInternalUrl(url: string): boolean {
  if (!url.startsWith(`${BASE_URL}/`) && url !== `${BASE_URL}/`) return false;
  if (url.includes('?')) return false; // Exclude search result / query URLs
  if (url.includes('/private') || url.includes('/draft') || url.includes('/test')) return false;
  if (url.includes('rajfitbox.online')) return false;
  return true;
}

export function buildSitemapEntries(): SitemapUrlEntry[] {
  const entries: SitemapUrlEntry[] = [];
  const seenUrls = new Set<string>();

  const addEntry = (entry: SitemapUrlEntry) => {
    if (!isValidInternalUrl(entry.loc)) return;
    if (seenUrls.has(entry.loc)) return;
    seenUrls.add(entry.loc);
    entries.push(entry);
  };

  const publishedTutorials = getPublishedTutorials();

  // Compute the most recent modification date across published tutorials (if any)
  const latestPublishedDate = publishedTutorials.reduce<string>(
    (latest, tutorial) => (tutorial.updatedDate > latest ? tutorial.updatedDate : latest),
    SITE_CONFIG.lastSiteUpdate
  );

  // 1. Genuine public static pages (including Homepage)
  for (const page of STATIC_SITE_PAGES) {
    if (!page.includeInSitemap) continue;
    const isDynamicListing = page.path === '/' || page.path === '/tutorials';
    addEntry({
      loc: normalizeCanonicalUrl(page.path),
      lastmod: isDynamicListing ? latestPublishedDate : page.updatedDate,
      changefreq: page.changefreq,
      priority: page.priority,
    });
  }

  // 2. Published category pages ONLY (excludes empty category pages automatically)
  for (const category of CATEGORIES) {
    const publishedInCategory = getTutorialsByCategory(category.slug, false);
    if (publishedInCategory.length === 0) {
      continue;
    }

    const categoryLastMod = publishedInCategory.reduce<string>(
      (latest, tutorial) => (tutorial.updatedDate > latest ? tutorial.updatedDate : latest),
      category.updatedDate
    );

    addEntry({
      loc: normalizeCanonicalUrl(`/category/${category.slug}`),
      lastmod: categoryLastMod,
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  // 3. Published tutorial pages ONLY (drafts and empty entries are strictly excluded)
  for (const tutorial of publishedTutorials) {
    addEntry({
      loc: normalizeCanonicalUrl(`/tutorial/${tutorial.slug}`),
      lastmod: tutorial.updatedDate || tutorial.publishedDate || SITE_CONFIG.lastSiteUpdate,
      changefreq: 'monthly',
      priority: '0.8',
    });
  }

  return entries;
}

export function renderSitemapXml(entries: SitemapUrlEntry[]): string {
  const urlNodes = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;
}

export function renderRobotsTxt(): string {
  return `User-agent: *
Allow: /
Disallow: /draft/
Disallow: /private/
Disallow: /search

Sitemap: ${BASE_URL}/sitemap.xml
`;
}

function main() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  const entries = buildSitemapEntries();
  const sitemapXml = renderSitemapXml(entries);
  const robotsTxt = renderRobotsTxt();

  const sitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  const robotsPath = path.join(PUBLIC_DIR, 'robots.txt');

  fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
  fs.writeFileSync(robotsPath, robotsTxt, 'utf8');

  console.log(
    `[RajFitBox.info] Generated sitemap.xml (${entries.length} public URLs, drafts & empty categories excluded) and robots.txt.`
  );
}

main();
