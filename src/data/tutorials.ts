import type { TutorialEntry } from '../types/content';
import { SITE_CONFIG } from './siteConfig';

/**
 * STRUCTURED TUTORIAL CONTENT STORE — RAJFITBOX.INFO
 *
 * Initial release contains ONLY the four draft-ready tutorial entries specified
 * by the founder (Raj Singh Sengar).
 *
 * Publishing workflow:
 * 1. Add your real tutorial sections (introduction, whatIsThisTool, steps,
 *    inputFields, screenshots, tables, formulas, exampleCalculation,
 *    understandingResult, commonMistakes, tipsForBetterResults, faqs,
 *    actualToolUrl, etc.).
 * 2. Set `publishedDate` (YYYY-MM-DD) and update `updatedDate` (YYYY-MM-DD).
 * 3. Change `status: 'draft'` to `status: 'published'`.
 * 4. Run `npm run build` — the build script automatically adds published
 *    tutorials (and their active category pages) to sitemap.xml while excluding
 *    all drafts and empty pages.
 */
export const TUTORIALS: TutorialEntry[] = [
  {
    id: 'bmi-calculator-tutorial',
    title: 'How to Use a BMI Calculator',
    slug: 'how-to-use-a-bmi-calculator',
    categorySlug: 'bmi-and-body-composition-guides',
    secondaryCategorySlugs: [
      'body-measurement-tools',
      'fitness-calculations',
      'beginner-fitness-guides',
      'fitness-tool-tutorials',
    ],
    toolName: 'BMI Calculator',
    keywords: [
      'BMI calculator',
      'body mass index',
      'body measurement',
      'body composition',
      'how to use BMI calculator',
    ],
    seoTitle: 'How to Use a BMI Calculator — Step-by-Step Guide | RajFitBox.info',
    metaDescription:
      'Step-by-step tutorial on how to use a BMI Calculator properly, prepared for RajFitBox.info by Raj Singh Sengar.',
    author: SITE_CONFIG.founder,
    updatedDate: '2026-12-11',
    status: 'draft',
    featured: true,
    popular: true,
    beginnerFriendly: true,
    relatedTutorialSlugs: [
      'how-to-use-a-daily-calorie-calculator',
      'how-to-use-a-weight-loss-calculator',
    ],
  },
  {
    id: 'daily-calorie-calculator-tutorial',
    title: 'How to Use a Daily Calorie Calculator',
    slug: 'how-to-use-a-daily-calorie-calculator',
    categorySlug: 'calories-and-nutrition',
    secondaryCategorySlugs: [
      'fitness-calculations',
      'beginner-fitness-guides',
      'fitness-tool-tutorials',
    ],
    toolName: 'Daily Calorie Calculator',
    keywords: [
      'daily calorie calculator',
      'calories',
      'nutrition',
      'energy intake',
      'how to use daily calorie calculator',
    ],
    seoTitle: 'How to Use a Daily Calorie Calculator — Step-by-Step Guide | RajFitBox.info',
    metaDescription:
      'Step-by-step tutorial on how to use a Daily Calorie Calculator effectively, prepared for RajFitBox.info by Raj Singh Sengar.',
    author: SITE_CONFIG.founder,
    updatedDate: '2026-12-11',
    status: 'draft',
    featured: true,
    popular: true,
    beginnerFriendly: true,
    relatedTutorialSlugs: [
      'how-to-use-a-weight-loss-calculator',
      'how-to-use-a-bmi-calculator',
    ],
  },
  {
    id: 'weight-loss-calculator-tutorial',
    title: 'How to Use a Weight Loss Calculator',
    slug: 'how-to-use-a-weight-loss-calculator',
    categorySlug: 'weight-management',
    secondaryCategorySlugs: [
      'weight-gain-and-weight-loss',
      'fitness-planning',
      'beginner-fitness-guides',
      'fitness-tool-tutorials',
    ],
    toolName: 'Weight Loss Calculator',
    keywords: [
      'weight loss calculator',
      'weight management',
      'fitness planning',
      'goal tracking',
      'how to use weight loss calculator',
    ],
    seoTitle: 'How to Use a Weight Loss Calculator — Step-by-Step Guide | RajFitBox.info',
    metaDescription:
      'Step-by-step tutorial on how to use a Weight Loss Calculator accurately, prepared for RajFitBox.info by Raj Singh Sengar.',
    author: SITE_CONFIG.founder,
    updatedDate: '2026-12-11',
    status: 'draft',
    featured: true,
    popular: true,
    beginnerFriendly: true,
    relatedTutorialSlugs: [
      'how-to-use-a-daily-calorie-calculator',
      'how-to-use-a-bmi-calculator',
    ],
  },
  {
    id: 'running-pace-calculator-tutorial',
    title: 'How to Use a Running Pace Calculator',
    slug: 'how-to-use-a-running-pace-calculator',
    categorySlug: 'running-and-cardio',
    secondaryCategorySlugs: [
      'exercise-tracking',
      'fitness-calculations',
      'workout-and-strength',
      'fitness-tool-tutorials',
    ],
    toolName: 'Running Pace Calculator',
    keywords: [
      'running pace calculator',
      'running',
      'cardio',
      'pace',
      'exercise tracking',
      'how to use running pace calculator',
    ],
    seoTitle: 'How to Use a Running Pace Calculator — Step-by-Step Guide | RajFitBox.info',
    metaDescription:
      'Step-by-step tutorial on how to use a Running Pace Calculator for training and race pacing, prepared for RajFitBox.info by Raj Singh Sengar.',
    author: SITE_CONFIG.founder,
    updatedDate: '2026-12-11',
    status: 'draft',
    featured: true,
    popular: true,
    beginnerFriendly: false,
    relatedTutorialSlugs: [
      'how-to-use-a-daily-calorie-calculator',
      'how-to-use-a-bmi-calculator',
    ],
  },
];

/**
 * Checks whether a tutorial entry contains real authored body content.
 * Used to ensure empty articles are never published or added to sitemap.xml.
 */
export function hasTutorialContent(tutorial: TutorialEntry): boolean {
  return Boolean(
    (tutorial.introduction && tutorial.introduction.trim().length > 0) ||
      (tutorial.whatIsThisTool && tutorial.whatIsThisTool.trim().length > 0) ||
      (tutorial.purposeOfTool && tutorial.purposeOfTool.trim().length > 0) ||
      (tutorial.whenShouldYouUseIt && tutorial.whenShouldYouUseIt.trim().length > 0) ||
      (tutorial.requirementsBeforeStarting && tutorial.requirementsBeforeStarting.length > 0) ||
      (tutorial.mainContent && tutorial.mainContent.length > 0) ||
      (tutorial.steps && tutorial.steps.length > 0) ||
      (tutorial.inputFields && tutorial.inputFields.length > 0) ||
      (tutorial.tables && tutorial.tables.length > 0) ||
      (tutorial.formulas && tutorial.formulas.length > 0) ||
      tutorial.exampleCalculation ||
      (tutorial.understandingResult && tutorial.understandingResult.length > 0) ||
      (tutorial.commonMistakes && tutorial.commonMistakes.length > 0) ||
      (tutorial.tipsForBetterResults && tutorial.tipsForBetterResults.length > 0)
  );
}

/**
 * Returns only tutorials that are explicitly marked 'published' AND contain real content.
 */
export function getPublishedTutorials(): TutorialEntry[] {
  return TUTORIALS.filter(
    (tutorial) => tutorial.status === 'published' && hasTutorialContent(tutorial)
  );
}

export function getDraftTutorials(): TutorialEntry[] {
  return TUTORIALS.filter(
    (tutorial) => tutorial.status === 'draft' || !hasTutorialContent(tutorial)
  );
}

export function getTutorialBySlug(slug: string): TutorialEntry | undefined {
  return TUTORIALS.find((tutorial) => tutorial.slug === slug);
}

export function getTutorialsByCategory(
  categorySlug: string,
  includeDrafts = false
): TutorialEntry[] {
  const pool = includeDrafts ? TUTORIALS : getPublishedTutorials();
  return pool.filter(
    (tutorial) =>
      tutorial.categorySlug === categorySlug ||
      (tutorial.secondaryCategorySlugs?.includes(categorySlug) ?? false)
  );
}

export function searchTutorials(
  query: string,
  categorySlug?: string,
  includeDrafts = true
): TutorialEntry[] {
  const normalized = query.trim().toLowerCase();
  let results = includeDrafts ? [...TUTORIALS] : getPublishedTutorials();

  if (categorySlug && categorySlug !== 'all') {
    results = results.filter(
      (tutorial) =>
        tutorial.categorySlug === categorySlug ||
        (tutorial.secondaryCategorySlugs?.includes(categorySlug) ?? false)
    );
  }

  if (!normalized) {
    return results;
  }

  return results.filter((tutorial) => {
    const searchable = [
      tutorial.title,
      tutorial.toolName,
      tutorial.categorySlug.replace(/-/g, ' '),
      ...(tutorial.secondaryCategorySlugs ?? []).map((s) => s.replace(/-/g, ' ')),
      ...tutorial.keywords,
      tutorial.shortDescription ?? '',
      tutorial.introduction ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalized);
  });
}
