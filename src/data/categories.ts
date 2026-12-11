import type { CategoryEntry } from '../types/content';

/**
 * Expandable category registry for RajFitBox.info.
 * To add a new category, append an entry here — navigation, category pages,
 * search filters, and automatic XML sitemap generation pick it up automatically.
 */
export const CATEGORIES: CategoryEntry[] = [
  {
    slug: 'body-measurement-tools',
    name: 'Body Measurement Tools',
    shortLabel: 'Body Measurements',
    description:
      'Educational walkthroughs covering how to gather accurate height, weight, and body circumference measurements for fitness tracking tools.',
    seoTitle: 'Body Measurement Tools Tutorials — RajFitBox.info',
    metaDescription:
      'Browse step-by-step educational guides on using body measurement fitness tools accurately on RajFitBox.info.',
    featuredInNav: true,
    iconKey: 'ruler',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'bmi-and-body-composition-guides',
    name: 'BMI and Body Composition Guides',
    shortLabel: 'BMI & Body Composition',
    description:
      'Practical tutorials explaining BMI and body composition tools, their inputs, and how to interpret general fitness estimates responsibly.',
    seoTitle: 'BMI and Body Composition Guides — RajFitBox.info',
    metaDescription:
      'Learn how to use BMI and body composition calculators properly with structured tutorials from RajFitBox.info.',
    iconKey: 'activity',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'calories-and-nutrition',
    name: 'Calories and Nutrition',
    shortLabel: 'Calories & Nutrition',
    description:
      'Step-by-step guides for calorie, energy intake, and macronutrient planning calculators used in everyday fitness routines.',
    seoTitle: 'Calories and Nutrition Tool Tutorials — RajFitBox.info',
    metaDescription:
      'Explore practical tutorials explaining calorie and nutrition calculators on RajFitBox.info.',
    featuredInNav: true,
    iconKey: 'utensils',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'weight-management',
    name: 'Weight Management',
    shortLabel: 'Weight Management',
    description:
      'Clear instructional articles explaining how to use weight tracking and goal-planning calculators safely and consistently.',
    seoTitle: 'Weight Management Tool Guides — RajFitBox.info',
    metaDescription:
      'Learn how to use weight management calculators and progress-tracking tools with step-by-step guides on RajFitBox.info.',
    featuredInNav: true,
    iconKey: 'scale',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'weight-gain-and-weight-loss',
    name: 'Weight Gain and Weight Loss',
    shortLabel: 'Weight Gain & Loss',
    description:
      'Dedicated tutorials on setting realistic calorie surplus or deficit targets using structured fitness calculators.',
    seoTitle: 'Weight Gain and Weight Loss Tool Tutorials — RajFitBox.info',
    metaDescription:
      'Step-by-step tutorials explaining weight gain and weight loss planning tools on RajFitBox.info.',
    iconKey: 'trending',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'workout-and-strength',
    name: 'Workout and Strength',
    shortLabel: 'Workout & Strength',
    description:
      'Educational walkthroughs for resistance training calculators, lifting load estimators, and structured workout logs.',
    seoTitle: 'Workout and Strength Tool Tutorials — RajFitBox.info',
    metaDescription:
      'Learn how to use workout and strength training tools with clear, practical guides on RajFitBox.info.',
    featuredInNav: true,
    iconKey: 'dumbbell',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'running-and-cardio',
    name: 'Running and Cardio',
    shortLabel: 'Running & Cardio',
    description:
      'Practical tutorials explaining running pace, split timing, distance conversion, and cardiovascular training tools.',
    seoTitle: 'Running and Cardio Tool Guides — RajFitBox.info',
    metaDescription:
      'Browse running pace and cardio calculator tutorials designed for everyday runners and athletes on RajFitBox.info.',
    featuredInNav: true,
    iconKey: 'footprints',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'fitness-planning',
    name: 'Fitness Planning',
    shortLabel: 'Fitness Planning',
    description:
      'Structured guides showing how to combine multiple fitness tools into a sustainable weekly training and progress plan.',
    seoTitle: 'Fitness Planning Guides — RajFitBox.info',
    metaDescription:
      'Learn how to organize training schedules and milestones using fitness planning tools on RajFitBox.info.',
    iconKey: 'calendar',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'exercise-tracking',
    name: 'Exercise Tracking',
    shortLabel: 'Exercise Tracking',
    description:
      'How-to articles focused on logging workouts, tracking training consistency, and reviewing measurable fitness trends over time.',
    seoTitle: 'Exercise Tracking Tutorials — RajFitBox.info',
    metaDescription:
      'Discover structured tutorials for exercise tracking tools and training logs on RajFitBox.info.',
    iconKey: 'clipboard',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'fitness-calculations',
    name: 'Fitness Calculations',
    shortLabel: 'Fitness Calculations',
    description:
      'Plain-language explanations of the inputs, units, and standard fitness calculation concepts behind common online calculators.',
    seoTitle: 'Fitness Calculations Guides — RajFitBox.info',
    metaDescription:
      'Understand the inputs and concepts behind common fitness calculations with guides from RajFitBox.info.',
    iconKey: 'calculator',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'beginner-fitness-guides',
    name: 'Beginner Fitness Guides',
    shortLabel: 'Beginner Guides',
    description:
      'Accessible introductory tutorials written for first-time users getting started with fitness calculators and training metrics.',
    seoTitle: 'Beginner Fitness Guides — RajFitBox.info',
    metaDescription:
      'Start here with beginner-friendly tutorials explaining everyday fitness calculators and tracking tools on RajFitBox.info.',
    iconKey: 'book',
    updatedDate: '2026-12-11',
  },
  {
    slug: 'fitness-tool-tutorials',
    name: 'Fitness Tool Tutorials',
    shortLabel: 'Tool Tutorials',
    description:
      'Comprehensive step-by-step documentation teaching how to navigate and get the most from fitness tools on RajFitBox.online.',
    seoTitle: 'Fitness Tool Tutorials — RajFitBox.info',
    metaDescription:
      'Complete step-by-step tutorials for fitness calculators and workout utilities on RajFitBox.info.',
    iconKey: 'compass',
    updatedDate: '2026-12-11',
  },
];

export function getCategoryBySlug(slug: string): CategoryEntry | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}
