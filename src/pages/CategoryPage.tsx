import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { TutorialCard } from '../components/TutorialCard';
import { CategoryIcon } from '../components/CategoryIcon';
import { SearchBar } from '../components/SearchBar';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getTutorialsByCategory, searchTutorials } from '../data/tutorials';
import { SITE_CONFIG } from '../data/siteConfig';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [query, setQuery] = useState('');

  const category = slug ? getCategoryBySlug(slug) : undefined;

  const publishedInCategory = useMemo(
    () => (category ? getTutorialsByCategory(category.slug, false) : []),
    [category]
  );

  const allInCategory = useMemo(
    () => (category ? searchTutorials(query, category.slug, true) : []),
    [category, query]
  );

  if (!category) {
    return <NotFoundPage />;
  }

  const otherCategories = CATEGORIES.filter((cat) => cat.slug !== category.slug).slice(0, 6);
  const isEmptyForIndexing = publishedInCategory.length === 0;

  return (
    <>
      <SeoHead
        title={category.seoTitle}
        description={category.metaDescription}
        canonicalPath={`/category/${category.slug}`}
        noIndex={isEmptyForIndexing}
        breadcrumbs={[
          { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
          { name: 'All Tutorials', url: `${SITE_CONFIG.siteUrl}/tutorials` },
          { name: category.name, url: `${SITE_CONFIG.siteUrl}/category/${category.slug}` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'All Tutorials', to: '/tutorials' },
            { label: category.name },
          ]}
        />

        <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-2xl p-6 sm:p-8 lg:p-10 mb-10">
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 rounded-xl bg-[#E9F7EE] dark:bg-[#1A2F26] text-[#15803D] dark:text-[#A7F3D0] inline-flex items-center justify-center shrink-0">
              <CategoryIcon iconKey={category.iconKey} className="w-6 h-6" />
            </span>
            <div className="max-w-3xl">
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
                {category.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#4B5563] dark:text-[#A3B9AD]">
                {category.description}
              </p>
              <p className="mt-4 text-xs text-[#6B7280] dark:text-[#8CA698] tabular-nums">
                {publishedInCategory.length > 0
                  ? `${publishedInCategory.length} published tutorial${publishedInCategory.length === 1 ? '' : 's'}`
                  : allInCategory.length > 0
                  ? `${allInCategory.length} planned draft ${allInCategory.length === 1 ? 'entry' : 'entries'} in preparation`
                  : 'Category ready — tutorials will appear here once published'}
              </p>
            </div>
          </div>

          <div className="mt-6 max-w-2xl">
            <SearchBar
              initialQuery={query}
              onQueryChange={setQuery}
              navigateOnSubmit={false}
              showDropdown={false}
              placeholder={`Filter guides inside ${category.shortLabel}...`}
            />
          </div>
        </div>

        {/* Category Tutorials */}
        {allInCategory.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allInCategory.map((tutorial) => (
              <TutorialCard key={tutorial.id} tutorial={tutorial} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-2xl p-8 sm:p-10">
            <h2 className="font-display text-xl font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
              {query
                ? `No guides matching "${query}" in ${category.name}`
                : `Tutorials for ${category.name} are coming soon`}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#A3B9AD] max-w-2xl">
              RajFitBox.info publishes only verified, hand-authored tutorials rather than empty or
              auto-generated articles. Once tutorials in this category are authored and published,
              they will appear here automatically.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Clear filter
                </button>
              )}
              <Link
                to="/tutorials"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F4FAF6] dark:bg-[#192B24] border border-[#CBE2D3] dark:border-[#274035] text-sm font-medium text-[#1F2937] dark:text-[#ECF5F0] hover:border-[#15803D]"
              >
                <span>View all tutorials</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.relatedToolsSite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0] hover:underline px-2 py-2"
              >
                <span>Visit RajFitBox.online</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* Explore Other Categories */}
        <section className="mt-16 pt-10 border-t border-[#DCEBE1] dark:border-[#1E3028]">
          <h2 className="font-display text-xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-5">
            Explore Other Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="flex items-center justify-between gap-3 bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-4 hover:border-[#059669] transition-colors"
              >
                <span className="font-display text-sm font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
                  {cat.name}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#059669] dark:text-[#A7F3D0]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
