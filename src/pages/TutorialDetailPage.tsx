import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Info } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { TutorialCard } from '../components/TutorialCard';
import { SafeImage } from '../components/SafeImage';
import { getCategoryBySlug } from '../data/categories';
import {
  getTutorialBySlug,
  hasTutorialContent,
  TUTORIALS,
} from '../data/tutorials';
import { SITE_CONFIG } from '../data/siteConfig';
import { NotFoundPage } from './NotFoundPage';

interface TocItem {
  id: string;
  label: string;
}

export function TutorialDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const tutorial = slug ? getTutorialBySlug(slug) : undefined;

  if (!tutorial) {
    return <NotFoundPage />;
  }

  const category = getCategoryBySlug(tutorial.categorySlug);
  const hasRealContent = hasTutorialContent(tutorial);
  const isPublished = tutorial.status === 'published' && hasRealContent;

  const relatedTutorials = (tutorial.relatedTutorialSlugs ?? [])
    .map((relSlug) => TUTORIALS.find((item) => item.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .filter((item) => (isPublished ? item.status === 'published' && hasTutorialContent(item) : true));

  // Build Table of Contents strictly from sections that have real content
  const tocItems: TocItem[] = [];
  if (tutorial.introduction) tocItems.push({ id: 'introduction', label: 'Introduction' });
  if (tutorial.whatIsThisTool) tocItems.push({ id: 'what-is-this-tool', label: 'What Is This Tool?' });
  if (tutorial.purposeOfTool) tocItems.push({ id: 'purpose', label: 'Purpose of the Tool' });
  if (tutorial.whenShouldYouUseIt) tocItems.push({ id: 'when-to-use', label: 'When Should You Use It?' });
  if (tutorial.requirementsBeforeStarting?.length) {
    tocItems.push({ id: 'requirements', label: 'Requirements Before Starting' });
  }
  if (tutorial.steps?.length) tocItems.push({ id: 'step-by-step', label: 'Step-by-Step Instructions' });
  if (tutorial.inputFields?.length) tocItems.push({ id: 'input-fields', label: 'Input Field Explanation' });
  if (tutorial.formulas?.length) tocItems.push({ id: 'formulas', label: 'Formulas' });
  if (tutorial.tables?.length) tocItems.push({ id: 'reference-tables', label: 'Reference Tables' });
  if (tutorial.exampleCalculation) tocItems.push({ id: 'example-calculation', label: 'Example Calculation' });
  if (tutorial.understandingResult?.length) {
    tocItems.push({ id: 'understanding-result', label: 'Understanding the Result' });
  }
  if (tutorial.commonMistakes?.length) tocItems.push({ id: 'common-mistakes', label: 'Common Mistakes' });
  if (tutorial.tipsForBetterResults?.length) {
    tocItems.push({ id: 'tips', label: 'Tips for Better Results' });
  }
  if (tutorial.faqs?.length) tocItems.push({ id: 'faqs', label: 'Frequently Asked Questions' });

  const structuredData: Record<string, unknown>[] = [];
  if (isPublished) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: tutorial.title,
      description: tutorial.metaDescription,
      author: {
        '@type': 'Person',
        name: tutorial.author,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentBrand,
      },
      datePublished: tutorial.publishedDate ?? tutorial.updatedDate,
      dateModified: tutorial.updatedDate,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${SITE_CONFIG.siteUrl}/tutorial/${tutorial.slug}`,
      },
    });

    if (tutorial.faqs && tutorial.faqs.length > 0) {
      structuredData.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: tutorial.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }
  }

  return (
    <>
      <SeoHead
        title={tutorial.seoTitle}
        description={tutorial.metaDescription}
        canonicalPath={`/tutorial/${tutorial.slug}`}
        ogType={isPublished ? 'article' : 'website'}
        noIndex={!isPublished}
        publishedTime={isPublished ? tutorial.publishedDate : undefined}
        modifiedTime={tutorial.updatedDate}
        author={tutorial.author}
        breadcrumbs={[
          { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
          { name: 'All Tutorials', url: `${SITE_CONFIG.siteUrl}/tutorials` },
          ...(category
            ? [{ name: category.name, url: `${SITE_CONFIG.siteUrl}/category/${category.slug}` }]
            : []),
          { name: tutorial.title, url: `${SITE_CONFIG.siteUrl}/tutorial/${tutorial.slug}` },
        ]}
        structuredData={structuredData}
      />

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'All Tutorials', to: '/tutorials' },
            ...(category ? [{ label: category.shortLabel, to: `/category/${category.slug}` }] : []),
            { label: tutorial.title },
          ]}
        />

        {/* Section 1: Tutorial Title & Clean Unboxed Metadata */}
        <header className="max-w-4xl pb-8 border-b border-[#DCEBE1] dark:border-[#1E3028]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#526259] dark:text-[#96B0A2] mb-4">
            {category && (
              <Link
                to={`/category/${category.slug}`}
                className="font-medium text-[#15803D] dark:text-[#A7F3D0] hover:underline"
              >
                {category.name}
              </Link>
            )}
            <span aria-hidden="true">·</span>
            <span>By {tutorial.author}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {isPublished && tutorial.publishedDate
                ? `Published ${tutorial.publishedDate}`
                : `Last updated ${tutorial.updatedDate}`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium">
              {isPublished ? 'Published Guide' : 'Draft — Not Indexed'}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1F2937] dark:text-[#ECF5F0] leading-[1.14]">
            {tutorial.title}
          </h1>

          {isPublished && tutorial.shortDescription && (
            <p className="mt-4 text-lg leading-relaxed text-[#4B5563] dark:text-[#B4C9BE]">
              {tutorial.shortDescription}
            </p>
          )}

          {/* Optional Direct Button to Actual Tool (only when actualToolUrl is supplied) */}
          {tutorial.actualToolUrl && (
            <div className="mt-6">
              <a
                href={tutorial.actualToolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>{tutorial.actualToolLabel ?? `Visit Actual ${tutorial.toolName}`}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </header>

        {/* Main Content Grid + Dynamic Sidebar TOC */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className={tocItems.length > 0 ? 'lg:col-span-8 space-y-12' : 'lg:col-span-9 space-y-12'}>
            {/* Cover Image (only if real cover image is supplied) */}
            {tutorial.coverImage && (
              <figure className="rounded-2xl overflow-hidden border border-[#DCEBE1] dark:border-[#21362C] bg-white dark:bg-[#14221C]">
                <SafeImage
                  src={tutorial.coverImage}
                  alt={tutorial.coverImageAlt ?? tutorial.title}
                  loading="eager"
                  className="w-full h-auto object-cover"
                />
              </figure>
            )}

            {/* Honest Draft State when content has not been supplied yet */}
            {!isPublished && (
              <section
                aria-label="Draft status notice"
                className="bg-white dark:bg-[#14221C] border border-[#CBE2D3] dark:border-[#243A30] rounded-2xl p-6 sm:p-8"
              >
                <div className="flex items-start gap-3.5">
                  <Info
                    className="w-5 h-5 text-[#15803D] dark:text-[#A7F3D0] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-3">
                    <h2 className="font-display text-xl font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
                      Draft Entry — Tutorial Content in Preparation
                    </h2>
                    <p className="text-[15px] leading-relaxed text-[#4B5563] dark:text-[#B4C9BE]">
                      This tutorial entry for <strong>{tutorial.toolName}</strong> is reserved in
                      the RajFitBox.info publishing structure and is currently kept as an
                      unpublished draft. Real step-by-step instructions, screenshots, input field
                      explanations, examples, and the direct tool link will be added by{' '}
                      {tutorial.author} before publication.
                    </p>
                    <p className="text-sm text-[#6B7280] dark:text-[#96B0A2]">
                      For SEO quality and Google Search Console hygiene, this draft route sets{' '}
                      <code className="font-mono text-xs bg-[#F4FAF6] dark:bg-[#1B2D25] px-1.5 py-0.5 rounded">
                        noindex, nofollow
                      </code>{' '}
                      and is automatically excluded from <code className="font-mono text-xs">sitemap.xml</code>{' '}
                      until published with real content.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to="/tutorials"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F4FAF6] dark:bg-[#192B24] border border-[#CBE2D3] dark:border-[#274035] text-sm font-medium text-[#1F2937] dark:text-[#ECF5F0] hover:border-[#15803D]"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Back to All Tutorials</span>
                      </Link>
                      <a
                        href={SITE_CONFIG.relatedToolsSite.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-medium transition-colors"
                      >
                        <span>Visit RajFitBox.online</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Section 2: Introduction */}
            {tutorial.introduction && (
              <section id="introduction" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
                  Introduction
                </h2>
                <p className="text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]">
                  {tutorial.introduction}
                </p>
              </section>
            )}

            {/* Section 3: What Is This Tool? */}
            {tutorial.whatIsThisTool && (
              <section id="what-is-this-tool" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
                  What Is This Tool?
                </h2>
                <p className="text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]">
                  {tutorial.whatIsThisTool}
                </p>
              </section>
            )}

            {/* Section 4: Purpose of the Tool */}
            {tutorial.purposeOfTool && (
              <section id="purpose" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
                  Purpose of the Tool
                </h2>
                <p className="text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]">
                  {tutorial.purposeOfTool}
                </p>
              </section>
            )}

            {/* Section 5: When Should You Use It? */}
            {tutorial.whenShouldYouUseIt && (
              <section id="when-to-use" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
                  When Should You Use It?
                </h2>
                <p className="text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]">
                  {tutorial.whenShouldYouUseIt}
                </p>
              </section>
            )}

            {/* Optional Additional Main Content Paragraphs */}
            {tutorial.mainContent && tutorial.mainContent.length > 0 && (
              <section className="space-y-4">
                {tutorial.mainContent.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            )}

            {/* Section 6: Requirements Before Starting */}
            {tutorial.requirementsBeforeStarting &&
              tutorial.requirementsBeforeStarting.length > 0 && (
                <section id="requirements" className="scroll-mt-24">
                  <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
                    Requirements Before Starting
                  </h2>
                  <ul className="space-y-2.5 list-disc pl-5 text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]">
                    {tutorial.requirementsBeforeStarting.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

            {/* Section 7: Step-by-Step Usage Instructions */}
            {tutorial.steps && tutorial.steps.length > 0 && (
              <section id="step-by-step" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-6">
                  Step-by-Step Usage Instructions
                </h2>
                <ol className="space-y-6">
                  {tutorial.steps.map((step) => (
                    <li
                      key={step.stepNumber}
                      className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-6"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0] tabular-nums shrink-0">
                          Step {step.stepNumber}.
                        </span>
                        <h3 className="font-display text-lg font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#4B5563] dark:text-[#B4C9BE]">
                        {step.description}
                      </p>
                      {step.image && (
                        <figure className="mt-4">
                          <div className="rounded-lg overflow-hidden border border-[#DCEBE1] dark:border-[#21362C]">
                            <SafeImage
                              src={step.image.src}
                              alt={step.image.alt}
                              className="w-full h-auto"
                            />
                          </div>
                          {step.image.caption && (
                            <figcaption className="mt-2 text-xs text-[#6B7280] dark:text-[#8CA698]">
                              {step.image.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Section 8: Input Field Explanation */}
            {tutorial.inputFields && tutorial.inputFields.length > 0 && (
              <section id="input-fields" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-5">
                  Input Field Explanation
                </h2>
                <div className="overflow-x-auto bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#DCEBE1] dark:border-[#21362C] bg-[#F4FAF6] dark:bg-[#192A23]">
                        <th className="py-3.5 px-4 font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
                          Field
                        </th>
                        <th className="py-3.5 px-4 font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
                          Unit / Format
                        </th>
                        <th className="py-3.5 px-4 font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
                          Explanation
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EBF4EE] dark:divide-[#1E3128]">
                      {tutorial.inputFields.map((field, idx) => (
                        <tr key={idx}>
                          <td className="py-3.5 px-4 font-medium text-[#1F2937] dark:text-[#ECF5F0] whitespace-nowrap">
                            {field.fieldName}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-[#526259] dark:text-[#96B0A2] tabular-nums whitespace-nowrap">
                            {field.unitOrFormat ?? '—'}
                          </td>
                          <td className="py-3.5 px-4 text-[#4B5563] dark:text-[#B4C9BE] leading-relaxed">
                            {field.explanation}
                            {field.exampleValue && (
                              <span className="block mt-1 text-xs font-mono text-[#6B7280] dark:text-[#8CA698]">
                                Example: {field.exampleValue}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Optional Formulas Section */}
            {tutorial.formulas && tutorial.formulas.length > 0 && (
              <section id="formulas" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-5">
                  Formulas Used
                </h2>
                <div className="space-y-4">
                  {tutorial.formulas.map((formula, idx) => (
                    <div
                      key={idx}
                      className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-5"
                    >
                      <h3 className="font-display text-base font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
                        {formula.label}
                      </h3>
                      <pre className="mt-2.5 p-3.5 rounded-lg bg-[#F4FAF6] dark:bg-[#101A16] font-mono text-sm text-[#15803D] dark:text-[#A7F3D0] overflow-x-auto tabular-nums">
                        {formula.expression}
                      </pre>
                      {formula.explanation && (
                        <p className="mt-2.5 text-sm text-[#4B5563] dark:text-[#B4C9BE]">
                          {formula.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Optional Structured Reference Tables */}
            {tutorial.tables && tutorial.tables.length > 0 && (
              <section id="reference-tables" className="scroll-mt-24 space-y-6">
                {tutorial.tables.map((table, idx) => (
                  <div key={idx}>
                    {table.title && (
                      <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
                        {table.title}
                      </h2>
                    )}
                    <div className="overflow-x-auto bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl">
                      <table className="w-full text-left border-collapse text-sm tabular-nums">
                        <thead>
                          <tr className="border-b border-[#DCEBE1] dark:border-[#21362C] bg-[#F4FAF6] dark:bg-[#192A23]">
                            {table.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                className="py-3.5 px-4 font-semibold text-[#1F2937] dark:text-[#ECF5F0]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EBF4EE] dark:divide-[#1E3128]">
                          {table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className="py-3.5 px-4 text-[#4B5563] dark:text-[#B4C9BE]"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {table.note && (
                      <p className="mt-2 text-xs text-[#6B7280] dark:text-[#8CA698]">
                        {table.note}
                      </p>
                    )}
                  </div>
                ))}
              </section>
            )}

            {/* Optional Screenshots Gallery */}
            {tutorial.screenshots && tutorial.screenshots.length > 0 && (
              <section className="space-y-5">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
                  Tool Screenshots
                </h2>
                <div className="grid grid-cols-1 gap-6">
                  {tutorial.screenshots.map((shot, idx) => (
                    <figure key={idx}>
                      <div className="rounded-xl overflow-hidden border border-[#DCEBE1] dark:border-[#21362C]">
                        <SafeImage src={shot.src} alt={shot.alt} className="w-full h-auto" />
                      </div>
                      {shot.caption && (
                        <figcaption className="mt-2 text-xs text-[#6B7280] dark:text-[#8CA698]">
                          {shot.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {/* Section 9: Example Calculation */}
            {tutorial.exampleCalculation && (
              <section id="example-calculation" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
                  {tutorial.exampleCalculation.title ?? 'Example Calculation'}
                </h2>
                <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-6 space-y-4">
                  <p className="text-[15px] leading-relaxed text-[#374151] dark:text-[#C5D8CE]">
                    {tutorial.exampleCalculation.scenario}
                  </p>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {tutorial.exampleCalculation.inputs.map((inp, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-[#F4FAF6] dark:bg-[#192A23] flex items-center justify-between gap-2 text-sm"
                      >
                        <dt className="text-[#526259] dark:text-[#96B0A2]">{inp.label}</dt>
                        <dd className="font-mono font-medium text-[#1F2937] dark:text-[#ECF5F0] tabular-nums">
                          {inp.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="pt-3 border-t border-[#EBF4EE] dark:border-[#1E3128]">
                    <p className="text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0]">
                      Result: {tutorial.exampleCalculation.resultSummary}
                    </p>
                    {tutorial.exampleCalculation.interpretation && (
                      <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#B4C9BE]">
                        {tutorial.exampleCalculation.interpretation}
                      </p>
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* Section 10: Understanding the Result */}
            {tutorial.understandingResult && tutorial.understandingResult.length > 0 && (
              <section id="understanding-result" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
                  Understanding the Result
                </h2>
                <div className="space-y-3.5 text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]">
                  {tutorial.understandingResult.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </section>
            )}

            {/* Section 11: Common Mistakes */}
            {tutorial.commonMistakes && tutorial.commonMistakes.length > 0 && (
              <section id="common-mistakes" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
                  Common Mistakes
                </h2>
                <ul className="space-y-2.5 list-disc pl-5 text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]">
                  {tutorial.commonMistakes.map((mistake, idx) => (
                    <li key={idx}>{mistake}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Section 12: Tips for Better Results */}
            {tutorial.tipsForBetterResults && tutorial.tipsForBetterResults.length > 0 && (
              <section id="tips" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
                  Tips for Better Results
                </h2>
                <ul className="space-y-2.5 list-disc pl-5 text-base leading-relaxed text-[#374151] dark:text-[#C5D8CE]">
                  {tutorial.tipsForBetterResults.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Section 13: Frequently Asked Questions */}
            {tutorial.faqs && tutorial.faqs.length > 0 && (
              <section id="faqs" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-5">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={tutorial.faqs} />
              </section>
            )}

            {/* Section 15: Bottom Callout to Visit Actual Fitness Tool (only when actualToolUrl exists) */}
            {tutorial.actualToolUrl && (
              <section className="bg-[#EAF7EF] dark:bg-[#162820] border border-[#CFE7D8] dark:border-[#243C31] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
                    Ready to try the {tutorial.toolName}?
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#B4C9BE]">
                    Open the live tool directly on {SITE_CONFIG.relatedToolsSite.name}.
                  </p>
                </div>
                <a
                  href={tutorial.actualToolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{tutorial.actualToolLabel ?? 'Visit Actual Fitness Tool'}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </section>
            )}

            {/* Responsible Health & Fitness Educational Notice */}
            <aside className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-5 text-xs sm:text-sm leading-relaxed text-[#526259] dark:text-[#96B0A2]">
              <strong className="text-[#1F2937] dark:text-[#ECF5F0]">
                Educational Health Notice:
              </strong>{' '}
              Fitness calculators and tutorials on {SITE_CONFIG.siteName} are provided strictly for
              general educational and informational purposes. Calculated values are estimates—not
              medical diagnoses or guaranteed fitness outcomes. Consult a qualified healthcare
              professional before making medical or major dietary changes.{' '}
              <Link
                to="/disclaimer"
                className="text-[#15803D] dark:text-[#A7F3D0] font-medium hover:underline"
              >
                Read full disclaimer
              </Link>
              .
            </aside>
          </div>

          {/* Right Sidebar: Dynamic TOC + Companion Tools Link */}
          <aside className={tocItems.length > 0 ? 'lg:col-span-4 space-y-6' : 'lg:col-span-3 space-y-6'}>
            <div className="lg:sticky lg:top-28 space-y-6">
              {tocItems.length > 0 && (
                <nav
                  aria-label="Table of contents"
                  className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-5"
                >
                  <h2 className="font-display text-sm font-semibold text-[#1F2937] dark:text-[#ECF5F0] mb-3">
                    On This Page
                  </h2>
                  <ul className="space-y-2 text-sm">
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="text-[#4B5563] dark:text-[#A3B9AD] hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-5">
                <p className="text-xs font-medium text-[#15803D] dark:text-[#A7F3D0] mb-1">
                  {SITE_CONFIG.parentBrand}
                </p>
                <h2 className="font-display text-base font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
                  Use Live Fitness Tools
                </h2>
                <p className="mt-2 text-sm text-[#4B5563] dark:text-[#A3B9AD]">
                  {SITE_CONFIG.siteName} focuses purely on step-by-step guides. Visit{' '}
                  {SITE_CONFIG.relatedToolsSite.name} to access interactive fitness calculators.
                </p>
                <a
                  href={tutorial.actualToolUrl ?? SITE_CONFIG.relatedToolsSite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors"
                >
                  <span>
                    {tutorial.actualToolUrl ? 'Visit Actual Fitness Tool' : 'Open RajFitBox.online'}
                  </span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Section 14: Related Tutorials */}
        {relatedTutorials.length > 0 && (
          <section className="mt-16 pt-10 border-t border-[#DCEBE1] dark:border-[#1E3028]">
            <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-6">
              Related Tutorials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTutorials.map((related) => (
                <TutorialCard key={related.id} tutorial={related} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
