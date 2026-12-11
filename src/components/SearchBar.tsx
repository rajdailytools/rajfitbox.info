import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { hasTutorialContent, searchTutorials } from '../data/tutorials';

interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  onQueryChange?: (query: string) => void;
  navigateOnSubmit?: boolean;
  showDropdown?: boolean;
  className?: string;
}

export function SearchBar({
  initialQuery = '',
  placeholder = 'Search by tool name, topic, or keyword (e.g., BMI, calorie, running pace)...',
  onQueryChange,
  navigateOnSubmit = true,
  showDropdown = true,
  className = '',
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const matchedTutorials = useMemo(() => {
    if (!query.trim()) return [];
    return searchTutorials(query, 'all', true).slice(0, 6);
  }, [query]);

  const matchedCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.shortLabel.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [query]);

  const handleChange = (value: string) => {
    setQuery(value);
    setIsOpen(true);
    onQueryChange?.(value);
  };

  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
    onQueryChange?.('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setIsOpen(false);
    if (navigateOnSubmit) {
      const trimmed = query.trim();
      navigate(trimmed ? `/tutorials?q=${encodeURIComponent(trimmed)}` : '/tutorials');
    }
  };

  const hasResults = matchedTutorials.length > 0 || matchedCategories.length > 0;

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleSubmit} role="search" aria-label="Search fitness tutorials">
        <div className="relative flex items-center">
          <Search
            className="w-5 h-5 text-[#059669] dark:text-[#A7F3D0] absolute left-4 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onFocus={() => showDropdown && query.trim() && setIsOpen(true)}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            aria-label="Search tutorials by tool name, topic, or keyword"
            className="w-full h-12 sm:h-13 pl-12 pr-28 rounded-xl bg-white dark:bg-[#14221C] border border-[#CBE2D3] dark:border-[#243A30] text-sm sm:text-[15px] text-[#1F2937] dark:text-[#ECF5F0] placeholder:text-[#6B7280] dark:placeholder:text-[#7D978A] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#15803D] dark:focus:ring-[#059669] focus:border-transparent transition-shadow"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="absolute right-24 inline-flex items-center justify-center w-8 h-8 rounded-md text-[#6B7280] dark:text-[#9CB3A7] hover:text-[#1F2937] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="submit"
            className="absolute right-1.5 h-9 sm:h-10 px-4 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#15803D]"
          >
            Search
          </button>
        </div>
      </form>

      {showDropdown && isOpen && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 mt-2 rounded-xl bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#243A30] shadow-lg overflow-hidden z-40">
          {!hasResults ? (
            <div className="p-5 text-sm text-[#4B5563] dark:text-[#A3B9AD]">
              No matching tutorials or categories found for &ldquo;{query}&rdquo;. Try searching for
              BMI, calorie, weight loss, or running pace.
            </div>
          ) : (
            <div className="divide-y divide-[#EBF4EE] dark:divide-[#1E3128]">
              {matchedTutorials.length > 0 && (
                <div className="p-3">
                  <p className="px-2 pb-2 text-xs font-medium text-[#6B7280] dark:text-[#8CA698]">
                    Tutorials
                  </p>
                  <ul className="space-y-0.5">
                    {matchedTutorials.map((tutorial) => {
                      const category = getCategoryBySlug(tutorial.categorySlug);
                      const isPublished =
                        tutorial.status === 'published' && hasTutorialContent(tutorial);
                      return (
                        <li key={tutorial.id}>
                          <Link
                            to={`/tutorial/${tutorial.slug}`}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg hover:bg-[#F4FAF6] dark:hover:bg-[#1B2E26] transition-colors"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#1F2937] dark:text-[#ECF5F0] truncate">
                                {tutorial.title}
                              </p>
                              <p className="text-xs text-[#6B7280] dark:text-[#8CA698] truncate">
                                {category?.shortLabel ?? tutorial.categorySlug}
                                <span aria-hidden="true"> · </span>
                                {isPublished ? 'Published guide' : 'Draft — Content in preparation'}
                              </p>
                            </div>
                            <ArrowRight
                              className="w-4 h-4 shrink-0 text-[#059669] dark:text-[#A7F3D0]"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {matchedCategories.length > 0 && (
                <div className="p-3">
                  <p className="px-2 pb-2 text-xs font-medium text-[#6B7280] dark:text-[#8CA698]">
                    Categories
                  </p>
                  <ul className="space-y-0.5">
                    {matchedCategories.map((cat) => (
                      <li key={cat.slug}>
                        <Link
                          to={`/category/${cat.slug}`}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg hover:bg-[#F4FAF6] dark:hover:bg-[#1B2E26] transition-colors text-sm text-[#374151] dark:text-[#C5D8CE]"
                        >
                          <span className="truncate font-medium">{cat.name}</span>
                          <ArrowRight
                            className="w-4 h-4 shrink-0 text-[#059669] dark:text-[#A7F3D0]"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
