import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SearchBar } from '../components/SearchBar';
import { TutorialCard } from '../components/TutorialCard';
import { CategoryIcon } from '../components/CategoryIcon';
import { CATEGORIES } from '../data/categories';
import {
  getPublishedTutorials,
  getTutorialsByCategory,
  searchTutorials,
} from '../data/tutorials';
import { SITE_CONFIG } from '../data/siteConfig';

const PAGE_SIZE = 6;

export function TutorialsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const initialCat = searchParams.get('category') ?? 'all';

  const [query, setQuery] = useState(initialQ);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [sortBy, setSortBy] = useState<'latest' | 'title'>('latest');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    setSelectedCategory(searchParams.get('category') ?? 'all');
  }, [searchParams]);

  const publishedCount = getPublishedTutorials().length;

  const filteredTutorials = useMemo(() => {
    const matches = searchTutorials(query, selectedCategory, true);
    if (sortBy === 'title') {
      return [...matches].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...matches].sort((a, b) =>
      (b.publishedDate ?? b.updatedDate).localeCompare(a.publishedDate ?? a.updatedDate)
    );
  }, [query, selectedCategory, sortBy]);

  const visibleTutorials = filteredTutorials.slice(0, visibleCount);
  const hasMore = visibleCount < filteredTutorials.length;

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    setVisibleCount(PAGE_SIZE);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') {
      next.delete('category');
    } else {
      next.set('category', slug);
    }
    setSearchParams(next, { replace: true });
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const isFilteredSearch = Boolean(searchParams.get('q'));

  return (
    <>
      <SeoHead
        title="All Fitness Tool Tutorials — RajFitBox.info"
        description="Search and browse step-by-step fitness calculator tutorials, category guides, and workout tool documentation on RajFitBox.info."
        canonicalPath="/tutorials"
        noIndex={isFilteredSearch}
        breadcrumbs={[
          { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
          { name: 'All Tutorials', url: `${SITE_CONFIG.siteUrl}/tutorials` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Tutorials' }]} />

        <div className="max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
            All Fitness Tool Tutorials
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#4B5563] dark:text-[#A3B9AD]">
            Search by tool name, topic, or keyword, or filter by category.
            {publishedCount === 0
              ? ' The four initial tutorial entries are currently saved as drafts while full walkthroughs and screenshots are prepared.'
              : ` Currently showing ${publishedCount} published tutorial${publishedCount === 1 ? '' : 's'}.`}
          </p>
        </div>

        {/* Search + Sort Bar */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-9">
            <SearchBar
              initialQuery={query}
              onQueryChange={handleQueryChange}
              navigateOnSubmit={false}
              showDropdown={false}
            />
          </div>
          <div className="lg:col-span-3 flex items-center justify-end gap-2">
            <label
              htmlFor="tutorial-sort"
              className="text-sm text-[#4B5563] dark:text-[#A3B9AD] whitespace-nowrap shrink-0"
            >
              Sort by
            </label>
            <select
              id="tutorial-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'latest' | 'title')}
              className="h-12 px-3.5 rounded-xl bg-white dark:bg-[#14221C] border border-[#CBE2D3] dark:border-[#243A30] text-sm text-[#1F2937] dark:text-[#ECF5F0] focus:outline-none focus:ring-2 focus:ring-[#15803D]"
            >
              <option value="latest">Latest Updated</option>
              <option value="title">Title (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Interactive Category Filter Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter tutorials by category">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#15803D] text-white'
                : 'bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] text-[#374151] dark:text-[#C5D8CE] hover:border-[#059669]'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => handleCategoryChange(category.slug)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category.slug
                  ? 'bg-[#15803D] text-white'
                  : 'bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] text-[#374151] dark:text-[#C5D8CE] hover:border-[#059669]'
              }`}
            >
              {category.shortLabel}
            </button>
          ))}
        </div>

        {/* Result Count */}
        <div className="mt-8 mb-5 flex items-center justify-between text-sm text-[#526259] dark:text-[#96B0A2]">
          <p className="tabular-nums">
            Showing {visibleTutorials.length} of {filteredTutorials.length} tutorial{' '}
            {filteredTutorials.length === 1 ? 'entry' : 'entries'}
          </p>
          {(query || selectedCategory !== 'all') && (
            <button
              type="button"
              onClick={() => {
                handleQueryChange('');
                handleCategoryChange('all');
              }}
              className="font-medium text-[#15803D] dark:text-[#A7F3D0] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Tutorial Cards Grid */}
        {visibleTutorials.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleTutorials.map((tutorial) => (
                <TutorialCard key={tutorial.id} tutorial={tutorial} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-white dark:bg-[#14221C] border border-[#CBE2D3] dark:border-[#243A30] text-sm font-semibold text-[#1F2937] dark:text-[#ECF5F0] hover:border-[#15803D] dark:hover:border-[#A7F3D0] transition-colors cursor-pointer"
                >
                  Load more tutorials
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-2xl p-8 sm:p-10 text-center">
            <h2 className="font-display text-xl font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
              No matching tutorials found
            </h2>
            <p className="mt-2 text-sm text-[#4B5563] dark:text-[#A3B9AD] max-w-md mx-auto">
              Try a broader keyword or select another category. New guides are added to this library
              as soon as real walkthroughs are published.
            </p>
            <button
              type="button"
              onClick={() => {
                handleQueryChange('');
                handleCategoryChange('all');
              }}
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Show all tutorial entries
            </button>
          </div>
        )}

        {/* Complete 12-Category Directory */}
        <section id="categories" className="mt-20 pt-12 border-t border-[#DCEBE1] dark:border-[#1E3028] scroll-mt-24">
          <h2 className="font-display text-2xl font-bold text-[#1F2937] dark:text-[#ECF5F0] mb-6">
            Browse by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((category) => {
              const publishedInCat = getTutorialsByCategory(category.slug, false).length;
              const plannedInCat = getTutorialsByCategory(category.slug, true).length;
              return (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className="group flex items-center justify-between gap-4 bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-4 hover:border-[#059669] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#E9F7EE] dark:bg-[#1A2F26] text-[#15803D] dark:text-[#A7F3D0] inline-flex items-center justify-center shrink-0">
                      <CategoryIcon iconKey={category.iconKey} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-[#1F2937] dark:text-[#ECF5F0] group-hover:text-[#15803D] dark:group-hover:text-[#A7F3D0] truncate">
                        {category.name}
                      </p>
                      <p className="text-xs text-[#6B7280] dark:text-[#8CA698] tabular-nums">
                        {publishedInCat > 0
                          ? `${publishedInCat} published`
                          : plannedInCat > 0
                          ? `${plannedInCat} in draft`
                          : 'Category ready'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 text-[#059669] dark:text-[#A7F3D0]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
