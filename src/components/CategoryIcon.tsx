import {
  Activity,
  BookOpen,
  Calculator,
  Calendar,
  ClipboardList,
  Compass,
  Dumbbell,
  Footprints,
  Ruler,
  Scale,
  TrendingUp,
  Utensils,
} from 'lucide-react';
import type { CategoryEntry } from '../types/content';

interface CategoryIconProps {
  iconKey: CategoryEntry['iconKey'];
  className?: string;
}

export function CategoryIcon({ iconKey, className = 'w-5 h-5' }: CategoryIconProps) {
  switch (iconKey) {
    case 'ruler':
      return <Ruler className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'dumbbell':
      return <Dumbbell className={className} aria-hidden="true" />;
    case 'footprints':
      return <Footprints className={className} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={className} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'compass':
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
}
