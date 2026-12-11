import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Compass, Layers } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SearchBar } from '../components/SearchBar';
import { TutorialCard } from '../components/TutorialCard';
import { CategoryIcon } from '../components/CategoryIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { SafeImage } from '../components/SafeImage';
import { SITE_CONFIG } from '../data/siteConfig';
import { CATEGORIES } from '../data/categories';
import {
  TUTORIALS,
  getPublishedTutorials,
  getTutorialsByCategory,
} from '../data/tutorials';
import { HOME_FAQS } from '../data/homeFaqs';

const LEARNING_RESOURCES = [
  {
    title: 'Body Measurements & Baseline Tracking',
    categorySlug: 'body-measurement-tools',
    image: SITE_CONFIG.resourceImages.bodyMeasurements,
    imageAlt:
      'Minimalist fitness scale, sage measuring tape, water bottle, and open training logbook on a stone counter',
    summary:
      'Learn how consistent measurement habits improve the usefulness of body composition and fitness tracking calculators.',
  },
  {
    title: 'Calorie & Nutrition Planning Concepts',
    categorySlug: 'calories-and-nutrition',
    image: SITE_CONFIG.resourceImages.nutritionCalories,
    imageAlt:
      'Balanced athletic nutrition bowls with greens, avocado, quinoa, protein, and a digital kitchen scale',
    summary:
      'Understand the inputs behind daily energy calculators and how to pair nutritional estimates with practical meal planning.',
  },
  {
    title: 'Running Pace & Cardio Progression',
    categorySlug: 'running-and-cardio',
    image: SITE_CONFIG.resourceImages.runningCardio,
    imageAlt:
      'Runner lacing up forest-green running shoes on an outdoor track with a stopwatch nearby',
    summary:
      'Explore how pace, split timing, and workout logs work together to organize distance and endurance training.',
  },
];

export function HomePage() {
  const publishedTutorials = getPublishedTutorials();
  const hasPublished = publishedTutorials.length > 0;

  // When real articles are published, display published guides first;
  // while the initial 4 entries remain in draft status, display them honestly as upcoming drafts.
  const featuredList = hasPublished
    ? publishedTutorials.filter((t) => t.featured)
    : TUTORIALS.filter((t) => t.featured);

  const popularList = hasPublished
    ? publishedTutorials.filter((t) => t.popular)
    : TUTORIALS.filter((t) => t.popular);

  const latestList = hasPublished
    ? [...publishedTutorials].sort((a, b) =>
        (b.publishedDate ?? b.updatedDate).localeCompare(a.publishedDate ?? a.updatedDate)
      )
    : [...TUTORIALS];

  const beginnerList = hasPublished
    ? publishedTutorials.filter((t) => t.beginnerFriendly)
    : TUTORIALS.filter((t) => t.beginnerFriendly);

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.siteName,
    url: `${SITE_CONFIG.siteUrl}/`,
    description: SITE_CONFIG.defaultMetaDescription,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.parentBrand,
      founder: {
        '@type': 'Person',
        name: SITE_CONFIG.founder,
      },
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_CONFIG.siteUrl}/tutorials?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title={SITE_CONFIG.defaultSeoTitle}
        description={SITE_CONFIG.defaultMetaDescription}
        canonicalPath="/"
        structuredData={[websiteSchema, faqSchema]}
      />

      {/* Section 4 & 5: Tutorial Search + Hero Section */}
      <section className="bg-white dark:bg-[#121F1A] border-b border-[#DCEBE1] dark:border-[#1E3028]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Prominent Live Tutorial Search */}
          <div className="max-w-3xl mx-auto mb-12">
            <SearchBar />
          </div>

          {/* Balanced 2-Column Editorial Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#15803D] dark:text-[#A7F3D0] mb-3">
                {SITE_CONFIG.parentBrand} · {SITE_CONFIG.tagline}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1F2937] dark:text-[#ECF5F0] leading-[1.12] max-w-xl">
                {SITE_CONFIG.hero.headline}
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#B4C9BE] max-w-xl">
                {SITE_CONFIG.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/tutorials"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm sm:text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D] dark:focus-visible:ring-offset-[#121F1A]"
                >
                  <span>{SITE_CONFIG.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href="#categories"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#F4FAF6] dark:bg-[#192B24] border border-[#CBE2D3] dark:border-[#274035] text-[#1F2937] dark:text-[#ECF5F0] hover:border-[#15803D] dark:hover:border-[#A7F3D0] text-sm sm:text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
                >
                  <span>{SITE_CONFIG.hero.secondaryCta}</span>
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EBF4EE] dark:border-[#1E3128] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#526259] dark:text-[#96B0A2]">
                <span>12 Organized Fitness Categories</span>
                <span aria-hidden="true">·</span>
                <span>Dedicated Educational Guides</span>
                <span aria-hidden="true">·</span>
                <span>Companion to RajFitBox.online</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#DCEBE1] dark:border-[#21362C] bg-[#F4FAF6] dark:bg-[#162720] min-h-[280px] lg:min-h-[380px]">
                <SafeImage
                  src={SITE_CONFIG.hero.image}
                  alt={SITE_CONFIG.hero.imageAlt}
                  fallbackTitle={SITE_CONFIG.hero.headline}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Featured Tutorials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
              Featured Tutorials
            </h2>
            <p className="mt-2 text-[15px] text-[#4B5563] dark:text-[#A3B9AD] max-w-2xl">
              {hasPublished
                ? 'Step-by-step walkthroughs covering essential fitness calculators and tracking tools.'
                : 'Our initial four core tutorials are structured and currently in draft preparation while full instructions and screenshots are finalized.'}
            </p>
          </div>
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all tutorials</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredList.map((tutorial) => (
            <TutorialCard key={tutorial.id} tutorial={tutorial} />
          ))}
        </div>
      </section>

      {/* Section 7: Popular Fitness Tool Guides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
                Popular Fitness Tool Guides
              </h2>
              <p className="mt-2 text-[15px] text-[#4B5563] dark:text-[#A3B9AD] max-w-2xl">
                Quick directory of the core fitness tool walkthroughs mapped to everyday training
                and nutrition planning.
              </p>
            </div>
            <a
              href={SITE_CONFIG.relatedToolsSite.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open calculators on RajFitBox.online</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-[#EBF4EE] dark:divide-[#1F3129]">
            {popularList.map((tutorial, index) => {
              const isPublished = tutorial.status === 'published';
              return (
                <div
                  key={tutorial.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <span className="font-mono text-sm font-medium text-[#059669] dark:text-[#A7F3D0] tabular-nums shrink-0">
                      0{index + 1}.
                    </span>
                    <div className="min-w-0">
                      <Link
                        to={`/tutorial/${tutorial.slug}`}
                        className="font-display text-base sm:text-lg font-semibold text-[#1F2937] dark:text-[#ECF5F0] hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                      >
                        {tutorial.title}
                      </Link>
                      <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#96B0A2] mt-0.5">
                        Tool: {tutorial.toolName}
                        <span aria-hidden="true"> · </span>
                        {isPublished ? 'Published' : 'Draft — Awaiting editorial content'}
                      </p>
                    </div>
                  </div>
                  <Link
                    to={`/tutorial/${tutorial.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#15803D] dark:text-[#A7F3D0] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>{isPublished ? 'Read guide' : 'View draft'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Tutorial Categories (All 12 Expandable Categories) */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
              Tutorial Categories
            </h2>
            <p className="mt-2 text-[15px] text-[#4B5563] dark:text-[#A3B9AD] max-w-2xl">
              Explore all 12 structured fitness guide categories designed to expand cleanly as new
              tutorials are published.
            </p>
          </div>
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Filter tutorials</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((category) => {
            const publishedCount = getTutorialsByCategory(category.slug, false).length;
            const totalPlannedCount = getTutorialsByCategory(category.slug, true).length;

            return (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="group flex flex-col justify-between bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-5 hover:border-[#059669] dark:hover:border-[#059669] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="w-10 h-10 rounded-lg bg-[#E9F7EE] dark:bg-[#1A2F26] text-[#15803D] dark:text-[#A7F3D0] inline-flex items-center justify-center shrink-0">
                      <CategoryIcon iconKey={category.iconKey} className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-medium text-[#526259] dark:text-[#96B0A2] tabular-nums">
                      {publishedCount > 0
                        ? `${publishedCount} published`
                        : totalPlannedCount > 0
                        ? `${totalPlannedCount} in draft`
                        : 'Ready for guides'}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#1F2937] dark:text-[#ECF5F0] group-hover:text-[#15803D] dark:group-hover:text-[#A7F3D0] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#A3B9AD]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0F7F2] dark:border-[#1D2F27] inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] dark:text-[#A7F3D0]">
                  <span>Browse category</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Section 9: Latest Tutorials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
              Latest Tutorials
            </h2>
            <p className="mt-2 text-[15px] text-[#4B5563] dark:text-[#A3B9AD]">
              {hasPublished
                ? 'Recently published and updated guides across the RajFitBox.info library.'
                : 'Most recently prepared tutorial entries awaiting final content publication.'}
            </p>
          </div>
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0] hover:underline whitespace-nowrap shrink-0"
          >
            <span>All tutorials</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {latestList.map((tutorial) => (
            <TutorialCard key={tutorial.id} tutorial={tutorial} />
          ))}
        </div>
      </section>

      {/* Section 10: Beginner-Friendly Guides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-[#EAF7EF] dark:bg-[#15251E] border border-[#CFE7D8] dark:border-[#22392F] rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
                Beginner-Friendly Guides
              </h2>
              <p className="mt-2 text-[15px] text-[#374151] dark:text-[#B4C9BE] max-w-2xl">
                Starting out with fitness calculators? These foundational guides are structured to
                walk through inputs, units, and common pitfalls in plain language.
              </p>
            </div>
            <Link
              to="/category/beginner-fitness-guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Beginner category</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {beginnerList.map((tutorial) => (
              <TutorialCard key={tutorial.id} tutorial={tutorial} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Fitness Learning Resources */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
            Fitness Learning Resources
          </h2>
          <p className="mt-2 text-[15px] text-[#4B5563] dark:text-[#A3B9AD] max-w-2xl">
            How RajFitBox.info organizes practical documentation so you can use fitness tools with
            clarity and realistic expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEARNING_RESOURCES.map((resource) => (
            <Link
              key={resource.title}
              to={`/category/${resource.categorySlug}`}
              className="group flex flex-col bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl overflow-hidden hover:border-[#059669] transition-colors"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAF7EF] dark:bg-[#192B24]">
                <SafeImage
                  src={resource.image}
                  alt={resource.imageAlt}
                  fallbackTitle={resource.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#1F2937] dark:text-[#ECF5F0] group-hover:text-[#15803D] dark:group-hover:text-[#A7F3D0] transition-colors">
                    {resource.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#A3B9AD]">
                    {resource.summary}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0]">
                  <span>Explore topic</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Educational Standards Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-5">
            <BookOpen className="w-5 h-5 text-[#15803D] dark:text-[#A7F3D0] mb-3" aria-hidden="true" />
            <h3 className="font-display text-base font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
              Structured Walkthroughs
            </h3>
            <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#A3B9AD]">
              Every published tutorial follows a consistent format covering prerequisites, input
              fields, steps, and interpretation guidance.
            </p>
          </div>
          <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-5">
            <Layers className="w-5 h-5 text-[#15803D] dark:text-[#A7F3D0] mb-3" aria-hidden="true" />
            <h3 className="font-display text-base font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
              Focused Exclusively on Education
            </h3>
            <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#A3B9AD]">
              RajFitBox.info stays clean and distraction-free by separating tutorials from the
              interactive calculators hosted on RajFitBox.online.
            </p>
          </div>
          <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-5">
            <CheckCircle2 className="w-5 h-5 text-[#15803D] dark:text-[#A7F3D0] mb-3" aria-hidden="true" />
            <h3 className="font-display text-base font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
              Responsible Health Context
            </h3>
            <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#A3B9AD]">
              Fitness metrics are framed clearly as general educational estimates—never as medical
              diagnoses or guaranteed outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Section 12: Frequently Asked Questions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4B5563] dark:text-[#A3B9AD]">
              Answers to common questions about RajFitBox.info, our editorial approach, and how
              our guides pair with RajFitBox.online.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0] hover:underline"
              >
                <span>Have another question? Contact us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* Section 13: Related RajToolBox Network Websites */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-4">
        <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#15803D] dark:text-[#A7F3D0] mb-2">
                {SITE_CONFIG.parentBrand}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
                Related RajToolBox Network Websites
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4B5563] dark:text-[#A3B9AD]">
                Ready to use the actual fitness calculators covered in our guides? Visit our
                dedicated fitness tools platform in the {SITE_CONFIG.parentBrand}.
              </p>
            </div>

            <div className="w-full lg:w-[420px] shrink-0 bg-[#F4FAF6] dark:bg-[#192B24] border border-[#CFE7D8] dark:border-[#274035] rounded-xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#15803D] dark:text-[#A7F3D0] mb-1">
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Official Fitness Tools Platform</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
                    {SITE_CONFIG.relatedToolsSite.name}
                  </h3>
                </div>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#B4C9BE]">
                {SITE_CONFIG.relatedToolsSite.description}
              </p>
              <a
                href={SITE_CONFIG.relatedToolsSite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Visit RajFitBox.online</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
