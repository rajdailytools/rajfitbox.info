import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { TutorialEntry } from '../types/content';
import { getCategoryBySlug } from '../data/categories';
import { hasTutorialContent } from '../data/tutorials';

interface TutorialCardProps {
  tutorial: TutorialEntry;
}

export function TutorialCard({ tutorial }: TutorialCardProps) {
  const category = getCategoryBySlug(tutorial.categorySlug);
  const isPublished = tutorial.status === 'published' && hasTutorialContent(tutorial);

  return (
    <article className="group flex flex-col justify-between bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-xl p-6 transition-colors duration-150 hover:border-[#059669] dark:hover:border-[#059669]">
      <div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#526259] dark:text-[#96B0A2] mb-3">
          <span>{category?.shortLabel ?? 'Fitness Guide'}</span>
          <span aria-hidden="true">·</span>
          <span
            className={
              isPublished
                ? 'text-[#15803D] dark:text-[#A7F3D0] font-medium'
                : 'text-[#6B7280] dark:text-[#8CA698] font-medium'
            }
          >
            {isPublished ? 'Published' : 'Draft — Content in preparation'}
          </span>
        </div>

        <h3 className="font-display text-lg font-semibold leading-snug text-[#1F2937] dark:text-[#ECF5F0] group-hover:text-[#15803D] dark:group-hover:text-[#A7F3D0] transition-colors">
          <Link
            to={`/tutorial/${tutorial.slug}`}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-sm"
          >
            {tutorial.title}
          </Link>
        </h3>

        {isPublished && tutorial.shortDescription ? (
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#B4C9BE]">
            {tutorial.shortDescription}
          </p>
        ) : (
          <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280] dark:text-[#96B0A2]">
            Scheduled tutorial for the {tutorial.toolName}. Real step-by-step instructions and
            examples will be published once finalized by {tutorial.author}.
          </p>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-[#EDF5F0] dark:border-[#1E3128] flex items-center justify-between gap-3 text-sm">
        <span className="text-xs text-[#6B7280] dark:text-[#8CA698] tabular-nums">
          {isPublished && tutorial.publishedDate
            ? `Published ${tutorial.publishedDate}`
            : `Updated ${tutorial.updatedDate}`}
        </span>
        <Link
          to={`/tutorial/${tutorial.slug}`}
          className="inline-flex items-center gap-1.5 font-medium text-[#15803D] dark:text-[#A7F3D0] hover:text-[#059669] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <span>{isPublished ? 'Read Tutorial' : 'View Draft Entry'}</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
