import type { StaticSitePage } from '../types/content';
import { SITE_CONFIG } from './siteConfig';

export const STATIC_SITE_PAGES: StaticSitePage[] = [
  {
    path: '/',
    title: 'Home',
    seoTitle: SITE_CONFIG.defaultSeoTitle,
    metaDescription: SITE_CONFIG.defaultMetaDescription,
    updatedDate: SITE_CONFIG.lastSiteUpdate,
    includeInSitemap: true,
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/tutorials',
    title: 'All Tutorials',
    seoTitle: 'All Fitness Tool Tutorials — RajFitBox.info',
    metaDescription:
      'Browse and search all fitness calculator tutorials, step-by-step tool guides, and training resources published on RajFitBox.info.',
    updatedDate: SITE_CONFIG.lastSiteUpdate,
    includeInSitemap: true,
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/about',
    title: 'About Us',
    seoTitle: 'About Us — RajFitBox.info | RajToolBox Network',
    metaDescription:
      'Learn about RajFitBox.info, founded by Raj Singh Sengar as part of the RajToolBox Network to teach people how to use fitness tools clearly and responsibly.',
    updatedDate: SITE_CONFIG.lastSiteUpdate,
    includeInSitemap: true,
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    title: 'Contact Us',
    seoTitle: 'Contact Us — RajFitBox.info | RajToolBox Network',
    metaDescription:
      'Get in touch with RajFitBox.info regarding fitness tool tutorial requests, feedback, or editorial corrections.',
    updatedDate: SITE_CONFIG.lastSiteUpdate,
    includeInSitemap: true,
    priority: '0.5',
    changefreq: 'monthly',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy — RajFitBox.info',
    metaDescription:
      'Read the Privacy Policy for RajFitBox.info, operated by Raj Singh Sengar under the RajToolBox Network.',
    updatedDate: SITE_CONFIG.lastSiteUpdate,
    includeInSitemap: true,
    priority: '0.3',
    changefreq: 'yearly',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions',
    seoTitle: 'Terms and Conditions — RajFitBox.info',
    metaDescription:
      'Review the Terms and Conditions governing the educational guides and tutorials published on RajFitBox.info.',
    updatedDate: SITE_CONFIG.lastSiteUpdate,
    includeInSitemap: true,
    priority: '0.3',
    changefreq: 'yearly',
  },
  {
    path: '/disclaimer',
    title: 'Disclaimer',
    seoTitle: 'Health & Educational Disclaimer — RajFitBox.info',
    metaDescription:
      'Read the fitness and educational disclaimer for RajFitBox.info explaining that guides and tool estimates are not medical advice.',
    updatedDate: SITE_CONFIG.lastSiteUpdate,
    includeInSitemap: true,
    priority: '0.3',
    changefreq: 'yearly',
  },
];
