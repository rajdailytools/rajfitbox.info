import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) — RajFitBox.info"
        description="The page you requested could not be found on RajFitBox.info."
        noIndex={true}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="font-mono text-sm font-medium text-[#15803D] dark:text-[#A7F3D0] tabular-nums">
          404
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-[#4B5563] dark:text-[#A3B9AD] max-w-lg mx-auto">
          The tutorial, category, or page you tried to open does not exist on RajFitBox.info or may
          have been moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Homepage</span>
          </Link>
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white dark:bg-[#14221C] border border-[#CBE2D3] dark:border-[#243A30] text-sm font-semibold text-[#1F2937] dark:text-[#ECF5F0] hover:border-[#15803D]"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Browse All Tutorials</span>
          </Link>
        </div>
      </div>
    </>
  );
}
