import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { SITE_CONFIG } from '../data/siteConfig';

const CATEGORY_NAV_LINKS = [
  { label: 'Body Measurements', to: '/category/body-measurement-tools' },
  { label: 'Calories & Nutrition', to: '/category/calories-and-nutrition' },
  { label: 'Weight Management', to: '/category/weight-management' },
  { label: 'Workout & Strength', to: '/category/workout-and-strength' },
  { label: 'Running & Cardio', to: '/category/running-and-cardio' },
];

const ALL_MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All Tutorials', to: '/tutorials' },
  ...CATEGORY_NAV_LINKS,
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setTopicsOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setTopicsOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setTopicsOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isTopicActive = CATEGORY_NAV_LINKS.some((item) => location.pathname === item.to);

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#101A16]/95 backdrop-blur-md border-b border-[#DCEBE1] dark:border-[#1E3028]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-md"
        >
          <span
            className="w-8 h-8 rounded-lg bg-[#15803D] text-white inline-flex items-center justify-center font-bold text-sm tracking-tight shadow-xs group-hover:bg-[#059669] transition-colors"
            aria-hidden="true"
          >
            RF
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#1F2937] dark:text-[#ECF5F0]">
            {SITE_CONFIG.siteName}
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#374151] dark:text-[#C5D8CE]"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'border-[#15803D] text-[#15803D] dark:border-[#A7F3D0] dark:text-[#A7F3D0]'
                  : 'border-transparent hover:text-[#15803D] dark:hover:text-[#A7F3D0]'
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/tutorials"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'border-[#15803D] text-[#15803D] dark:border-[#A7F3D0] dark:text-[#A7F3D0]'
                  : 'border-transparent hover:text-[#15803D] dark:hover:text-[#A7F3D0]'
              }`
            }
          >
            All Tutorials
          </NavLink>

          {/* Compact Fitness Topics Dropdown covering the 5 featured category links cleanly */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={topicsOpen}
              aria-haspopup="menu"
              onClick={() => setTopicsOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-sm ${
                isTopicActive
                  ? 'border-[#15803D] text-[#15803D] dark:border-[#A7F3D0] dark:text-[#A7F3D0]'
                  : 'border-transparent hover:text-[#15803D] dark:hover:text-[#A7F3D0]'
              }`}
            >
              <span>Fitness Guides</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  topicsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {topicsOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2.5 w-64 rounded-xl bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#22372E] shadow-lg py-2 z-50"
              >
                {CATEGORY_NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={({ isActive }) =>
                      `block px-4 py-2.5 text-sm transition-colors ${
                        isActive
                          ? 'bg-[#F4FAF6] dark:bg-[#1B2F27] text-[#15803D] dark:text-[#A7F3D0] font-semibold'
                          : 'text-[#374151] dark:text-[#C5D8CE] hover:bg-[#F4FAF6] dark:hover:bg-[#1B2F27] hover:text-[#15803D] dark:hover:text-[#A7F3D0]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="my-1.5 border-t border-[#E6F1EA] dark:border-[#22372E]" />
                <Link
                  to="/tutorials#categories"
                  role="menuitem"
                  className="block px-4 py-2 text-sm font-medium text-[#15803D] dark:text-[#A7F3D0] hover:bg-[#F4FAF6] dark:hover:bg-[#1B2F27] transition-colors"
                >
                  View all 12 categories
                </Link>
              </div>
            )}
          </div>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'border-[#15803D] text-[#15803D] dark:border-[#A7F3D0] dark:text-[#A7F3D0]'
                  : 'border-transparent hover:text-[#15803D] dark:hover:text-[#A7F3D0]'
              }`
            }
          >
            About Us
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'border-[#15803D] text-[#15803D] dark:border-[#A7F3D0] dark:text-[#A7F3D0]'
                  : 'border-transparent hover:text-[#15803D] dark:hover:text-[#A7F3D0]'
              }`
            }
          >
            Contact Us
          </NavLink>
        </nav>

        {/* Zone 3: Compact Utility + Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/tutorials"
            aria-label="Search tutorials"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#374151] dark:text-[#C5D8CE] hover:bg-[#F4FAF6] dark:hover:bg-[#192A23] hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#374151] dark:text-[#C5D8CE] hover:bg-[#F4FAF6] dark:hover:bg-[#192A23] hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <Link
            to="/tutorials"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#15803D] hover:bg-[#059669] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D] dark:focus-visible:ring-offset-[#101A16]"
          >
            Explore Tutorials
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1F2937] dark:text-[#ECF5F0] hover:bg-[#F4FAF6] dark:hover:bg-[#192A23] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Secondary Quick Category Bar on Desktop XL for direct 1-click access to all 5 fitness topics */}
      <div className="hidden lg:block border-t border-[#EBF4EE] dark:border-[#192922] bg-[#F4FAF6]/80 dark:bg-[#12201B]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-6 text-[13px] font-medium text-[#4B5563] dark:text-[#A3B9AD]">
            {CATEGORY_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#15803D] dark:text-[#A7F3D0] font-semibold'
                      : 'hover:text-[#15803D] dark:hover:text-[#A7F3D0]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <a
            href={SITE_CONFIG.relatedToolsSite.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-medium text-[#15803D] dark:text-[#A7F3D0] hover:underline whitespace-nowrap shrink-0"
          >
            Fitness Tools at RajFitBox.online
          </a>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#DCEBE1] dark:border-[#1E3028] bg-white dark:bg-[#101A16] px-4 py-4 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <ul className="space-y-1">
            {ALL_MOBILE_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F4FAF6] dark:bg-[#192A23] text-[#15803D] dark:text-[#A7F3D0]'
                        : 'text-[#374151] dark:text-[#C5D8CE] hover:bg-[#F4FAF6] dark:hover:bg-[#192A23]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-[#E6F1EA] dark:border-[#1E3028]">
            <a
              href={SITE_CONFIG.relatedToolsSite.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-4 py-2.5 rounded-lg text-sm font-medium bg-[#15803D] text-white hover:bg-[#059669] transition-colors"
            >
              Visit RajFitBox.online Tools
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
