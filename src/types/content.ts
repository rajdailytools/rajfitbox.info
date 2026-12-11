export type TutorialStatus = 'draft' | 'published';

export interface TutorialScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface TutorialStep {
  stepNumber: number;
  title: string;
  description: string;
  image?: TutorialScreenshot;
}

export interface TutorialInputField {
  fieldName: string;
  unitOrFormat?: string;
  explanation: string;
  exampleValue?: string;
}

export interface TutorialTable {
  title?: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface TutorialFormula {
  label: string;
  expression: string;
  explanation?: string;
}

export interface TutorialExample {
  title?: string;
  scenario: string;
  inputs: { label: string; value: string }[];
  resultSummary: string;
  interpretation?: string;
}

export interface TutorialFaq {
  question: string;
  answer: string;
}

export interface TutorialEntry {
  id: string;
  title: string;
  slug: string;
  categorySlug: string;
  secondaryCategorySlugs?: string[];
  toolName: string;
  keywords: string[];
  shortDescription?: string;
  introduction?: string;
  whatIsThisTool?: string;
  purposeOfTool?: string;
  whenShouldYouUseIt?: string;
  requirementsBeforeStarting?: string[];
  mainContent?: string[];
  steps?: TutorialStep[];
  inputFields?: TutorialInputField[];
  screenshots?: TutorialScreenshot[];
  tables?: TutorialTable[];
  formulas?: TutorialFormula[];
  exampleCalculation?: TutorialExample;
  understandingResult?: string[];
  commonMistakes?: string[];
  tipsForBetterResults?: string[];
  faqs?: TutorialFaq[];
  relatedTutorialSlugs?: string[];
  actualToolUrl?: string;
  actualToolLabel?: string;
  coverImage?: string;
  coverImageAlt?: string;
  seoTitle: string;
  metaDescription: string;
  author: string;
  publishedDate?: string;
  updatedDate: string;
  status: TutorialStatus;
  featured?: boolean;
  popular?: boolean;
  beginnerFriendly?: boolean;
}

export interface CategoryEntry {
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  featuredInNav?: boolean;
  iconKey:
    | 'ruler'
    | 'activity'
    | 'utensils'
    | 'scale'
    | 'trending'
    | 'dumbbell'
    | 'footprints'
    | 'calendar'
    | 'clipboard'
    | 'calculator'
    | 'book'
    | 'compass';
  updatedDate: string;
}

export interface StaticSitePage {
  path: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  updatedDate: string;
  includeInSitemap: boolean;
  priority: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
}
