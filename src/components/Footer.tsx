import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0D1612] border-t border-[#DCEBE1] dark:border-[#1E3028] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Network */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-md"
            >
              <span
                className="w-8 h-8 rounded-lg bg-[#15803D] text-white inline-flex items-center justify-center font-bold text-sm tracking-tight"
                aria-hidden="true"
              >
                RF
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-[#1F2937] dark:text-[#ECF5F0]">
                {SITE_CONFIG.siteName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#A3B9AD]">
              {SITE_CONFIG.tagline} Clear, step-by-step tutorials explaining how to use
              fitness calculators and workout tools responsibly.
            </p>
            <div className="text-xs space-y-1 text-[#6B7280] dark:text-[#86A092]">
              <p>Parent Brand: {SITE_CONFIG.parentBrand}</p>
              <p>Founder: {SITE_CONFIG.founder}</p>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4B5563] dark:text-[#A3B9AD]">
              <li>
                <Link
                  to="/"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/tutorials"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  All Tutorials
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.relatedToolsSite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#15803D] dark:text-[#A7F3D0] font-medium hover:underline"
                >
                  <span>RajFitBox.online Tools</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Fitness Categories */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
              Tutorial Categories
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4B5563] dark:text-[#A3B9AD]">
              <li>
                <Link
                  to="/category/body-measurement-tools"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  Body Measurements
                </Link>
              </li>
              <li>
                <Link
                  to="/category/calories-and-nutrition"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  Calories & Nutrition
                </Link>
              </li>
              <li>
                <Link
                  to="/category/weight-management"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  Weight Management
                </Link>
              </li>
              <li>
                <Link
                  to="/category/workout-and-strength"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  Workout & Strength
                </Link>
              </li>
              <li>
                <Link
                  to="/category/running-and-cardio"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  Running & Cardio
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies & Resources */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#1F2937] dark:text-[#ECF5F0] mb-4">
              Trust & Policies
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4B5563] dark:text-[#A3B9AD]">
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors"
                >
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E6F1EA] dark:border-[#1B2B24] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7280] dark:text-[#86A092]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.siteName} · {SITE_CONFIG.parentBrand} ·
            Founded by {SITE_CONFIG.founder}
          </p>
          <p>
            Educational fitness guides only. Tool estimates are not medical advice or diagnosis.
          </p>
        </div>
      </div>
    </footer>
  );
}
