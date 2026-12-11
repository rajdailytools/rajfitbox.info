import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';

type LegalPageType = 'privacy' | 'terms' | 'disclaimer';

interface LegalPageProps {
  type: LegalPageType;
}

const LEGAL_CONTENT: Record<
  LegalPageType,
  {
    path: string;
    title: string;
    seoTitle: string;
    description: string;
    sections: { heading: string; paragraphs: string[] }[];
  }
> = {
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy — RajFitBox.info',
    description:
      'Privacy Policy for RajFitBox.info operated by Raj Singh Sengar under the RajToolBox Network.',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          `This Privacy Policy explains how ${SITE_CONFIG.siteName}, operated by ${SITE_CONFIG.founder} under the ${SITE_CONFIG.parentBrand}, handles information when you browse our educational tutorials and guides.`,
        ],
      },
      {
        heading: 'Information We Do Not Require',
        paragraphs: [
          `${SITE_CONFIG.siteName} is an educational reading platform. You can read tutorials and browse categories without creating an account, logging in, or entering personal health metrics on this domain.`,
        ],
      },
      {
        heading: 'Browser Preferences',
        paragraphs: [
          'Your light or dark theme preference is stored locally in your browser (localStorage) solely to remember your visual reading preference between visits.',
        ],
      },
      {
        heading: 'External Links',
        paragraphs: [
          `Tutorials and navigation on ${SITE_CONFIG.siteName} link to our companion fitness tools website at ${SITE_CONFIG.relatedToolsSite.name} (${SITE_CONFIG.relatedToolsSite.url}) and may link to relevant external resources. External websites maintain their own privacy practices.`,
        ],
      },
      {
        heading: 'Contact & Updates',
        paragraphs: [
          `This policy may be updated as ${SITE_CONFIG.siteName} grows. If you have questions regarding privacy, please reach out via our Contact Us page.`,
        ],
      },
    ],
  },
  terms: {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions',
    seoTitle: 'Terms and Conditions — RajFitBox.info',
    description:
      'Terms and Conditions for accessing tutorials and educational fitness guides on RajFitBox.info.',
    sections: [
      {
        heading: 'Acceptance of Terms',
        paragraphs: [
          `By accessing ${SITE_CONFIG.siteName} (${SITE_CONFIG.siteUrl}), operated by ${SITE_CONFIG.founder} under the ${SITE_CONFIG.parentBrand}, you agree to these Terms and Conditions.`,
        ],
      },
      {
        heading: 'Educational Purpose Only',
        paragraphs: [
          `All articles, step-by-step walkthroughs, explanations, and reference materials published on ${SITE_CONFIG.siteName} are provided solely for educational and informational purposes. ${SITE_CONFIG.siteName} does not host interactive fitness calculators or provide medical, nutritional, or clinical counseling.`,
        ],
      },
      {
        heading: 'Intellectual Property',
        paragraphs: [
          `Unless stated otherwise, original text, layouts, and structured tutorials published on ${SITE_CONFIG.siteName} belong to ${SITE_CONFIG.founder} and the ${SITE_CONFIG.parentBrand}. You may reference or link to our pages for personal, non-commercial learning, provided you do not republish full articles as your own.`,
        ],
      },
      {
        heading: 'External Tools & Accuracy',
        paragraphs: [
          `While we aim to keep every tutorial accurate and up to date with tools hosted on ${SITE_CONFIG.relatedToolsSite.name}, fitness calculators and formulas evolve over time. Use all educational materials at your own discretion.`,
        ],
      },
    ],
  },
  disclaimer: {
    path: '/disclaimer',
    title: 'Disclaimer',
    seoTitle: 'Health & Educational Disclaimer — RajFitBox.info',
    description:
      'Health, fitness, and educational disclaimer for RajFitBox.info by RajToolBox Network.',
    sections: [
      {
        heading: 'Not Medical or Professional Health Advice',
        paragraphs: [
          `The tutorials, tool explanations, and fitness guides published on ${SITE_CONFIG.siteName} (founded by ${SITE_CONFIG.founder} under the ${SITE_CONFIG.parentBrand}) are intended strictly for general educational purposes. Nothing on this website constitutes medical advice, diagnosis, treatment, or a personalized prescription.`,
        ],
      },
      {
        heading: 'Estimates, Not Guarantees',
        paragraphs: [
          'Fitness calculators—including BMI, calorie, weight management, and running pace tools—produce general mathematical estimates based on standard equations and self-reported inputs. Individual health, metabolism, body composition, and training responses vary widely, and calculator outputs do not guarantee specific fitness or weight outcomes.',
        ],
      },
      {
        heading: 'Consult Qualified Professionals',
        paragraphs: [
          'Always consult a licensed physician, registered dietitian, or certified healthcare specialist before making significant changes to your diet, exercise routine, or health monitoring practices, especially if you have underlying medical conditions.',
        ],
      },
      {
        heading: 'External Websites',
        paragraphs: [
          `${SITE_CONFIG.siteName} links to ${SITE_CONFIG.relatedToolsSite.name} (${SITE_CONFIG.relatedToolsSite.url}) for live calculator usage. Please review any tool-specific guidance provided on the destination platform before relying on its output.`,
        ],
      },
    ],
  },
};

export function LegalPage({ type }: LegalPageProps) {
  const page = LEGAL_CONTENT[type];

  return (
    <>
      <SeoHead
        title={page.seoTitle}
        description={page.description}
        canonicalPath={page.path}
        breadcrumbs={[
          { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
          { name: page.title, url: `${SITE_CONFIG.siteUrl}${page.path}` },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: page.title }]} />

        <header className="pb-6 border-b border-[#DCEBE1] dark:border-[#1E3028]">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
            {page.title}
          </h1>
          <p className="mt-3 text-sm text-[#6B7280] dark:text-[#8CA698] tabular-nums">
            {SITE_CONFIG.siteName} · {SITE_CONFIG.parentBrand} · Owner / Founder:{' '}
            {SITE_CONFIG.founder} · Last updated {SITE_CONFIG.lastSiteUpdate}
          </p>
        </header>

        <div className="mt-8 space-y-8">
          {page.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-[#DCEBE1] dark:border-[#1E3028] flex flex-wrap gap-6 text-sm font-medium text-[#15803D] dark:text-[#A7F3D0]">
          <Link to="/about" className="hover:underline">
            About Us
          </Link>
          <Link to="/contact" className="hover:underline">
            Contact Us
          </Link>
          <Link to="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link to="/terms-and-conditions" className="hover:underline">
            Terms and Conditions
          </Link>
          <Link to="/disclaimer" className="hover:underline">
            Disclaimer
          </Link>
        </div>
      </div>
    </>
  );
}
