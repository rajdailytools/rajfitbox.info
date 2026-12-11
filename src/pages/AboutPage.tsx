import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us — RajFitBox.info | RajToolBox Network"
        description="Learn about RajFitBox.info, an educational fitness tool tutorials platform founded by Raj Singh Sengar as part of the RajToolBox Network."
        canonicalPath="/about"
        breadcrumbs={[
          { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
          { name: 'About Us', url: `${SITE_CONFIG.siteUrl}/about` },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
          About {SITE_CONFIG.siteName}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#4B5563] dark:text-[#B4C9BE]">
          {SITE_CONFIG.tagline}
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]">
          <p>
            <strong>{SITE_CONFIG.siteName}</strong> is a dedicated educational website within the{' '}
            <strong>{SITE_CONFIG.parentBrand}</strong>, created and maintained by{' '}
            <strong>{SITE_CONFIG.founder}</strong>. Its goal is straightforward: teach everyday
            users, beginners, and fitness enthusiasts how to understand and use online fitness
            calculators and workout tracking tools accurately.
          </p>

          <p>
            Many people open an online fitness calculator without knowing which measurement units to
            select, what each input field represents, or how to interpret the resulting estimate
            responsibly. {SITE_CONFIG.siteName} bridges that gap through clear, practical,
            step-by-step tutorials focused strictly on education.
          </p>

          <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-2xl p-6 sm:p-8 my-8">
            <h2 className="font-display text-xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
              Editorial & Platform Details
            </h2>
            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-[#6B7280] dark:text-[#8CA698]">Website</dt>
                <dd className="font-semibold text-[#1F2937] dark:text-[#ECF5F0] mt-0.5">
                  {SITE_CONFIG.siteName}
                </dd>
              </div>
              <div>
                <dt className="text-[#6B7280] dark:text-[#8CA698]">Owner / Founder</dt>
                <dd className="font-semibold text-[#1F2937] dark:text-[#ECF5F0] mt-0.5">
                  {SITE_CONFIG.founder}
                </dd>
              </div>
              <div>
                <dt className="text-[#6B7280] dark:text-[#8CA698]">Parent Brand</dt>
                <dd className="font-semibold text-[#1F2937] dark:text-[#ECF5F0] mt-0.5">
                  {SITE_CONFIG.parentBrand}
                </dd>
              </div>
              <div>
                <dt className="text-[#6B7280] dark:text-[#8CA698]">Companion Tools Website</dt>
                <dd className="mt-0.5">
                  <a
                    href={SITE_CONFIG.relatedToolsSite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#15803D] dark:text-[#A7F3D0] hover:underline"
                  >
                    <span>{SITE_CONFIG.relatedToolsSite.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] pt-2">
            Our Guiding Principles
          </h2>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Tutorials Only:</strong> We do not host duplicate calculators on{' '}
              {SITE_CONFIG.siteName}. Interactive calculators live on{' '}
              <a
                href={SITE_CONFIG.relatedToolsSite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#15803D] dark:text-[#A7F3D0] font-medium hover:underline"
              >
                RajFitBox.online
              </a>
              .
            </li>
            <li>
              <strong>Verified Editorial Publishing:</strong> Articles remain in draft status until
              real walkthroughs, examples, and instructions are finalized—never auto-generated
              filler.
            </li>
            <li>
              <strong>Responsible Health Framing:</strong> Fitness tool outputs are explained as
              general educational estimates rather than medical diagnoses or guaranteed health
              results.
            </li>
          </ul>
        </div>

        <div className="mt-10 pt-8 border-t border-[#DCEBE1] dark:border-[#1E3028] flex flex-wrap items-center gap-4">
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors"
          >
            <span>Explore Tutorials</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white dark:bg-[#14221C] border border-[#CBE2D3] dark:border-[#243A30] text-sm font-semibold text-[#1F2937] dark:text-[#ECF5F0] hover:border-[#15803D]"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </>
  );
}
