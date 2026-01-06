
export enum ModuleStatus {
  LOCKED = 'LOCKED',
  AVAILABLE = 'AVAILABLE',
  COMPLETED = 'COMPLETED'
}

export type CategoryType = 'INVESTMENTS' | 'ENTREPRENEURSHIP' | 'ECONOMY' | 'SAVINGS' | 'MATH' | 'MINDSET' | 'ADVICE';

export interface ContentChapter {
  id: string;
  title: string;
  summary: string;
  isCompleted: boolean;
}

export interface EducationalModule {
  id: string;
  title: string;
  category: CategoryType;
  description: string;
  level: number;
  status: ModuleStatus;
  chapters: ContentChapter[];
  icon: string;
}

export interface UserStats {
  level: number;
  xp: number;
  completedModules: number;
  streak: number;
}
