export type ProjectSource = 'github' | 'vercel';

export type SortBy = 'stars' | 'trending' | 'newest';

export interface Project {
  id: string;
  name: string;
  fullName: string;
  description: string;
  source: ProjectSource;
  url: string;
  demoUrl?: string;
  stars: number;
  forks?: number;
  language: string;
  languageColor: string;
  topics: string[];
  previewImage?: string;
  createdAt: string;
  updatedAt: string;
  featured?: boolean;
  trending: boolean;
  starsToday?: number;
}

export interface DailyData {
  date: string;
  updatedAt: string;
  projects: Project[];
  totalCount: number;
}

export interface FilterState {
  source: 'all' | ProjectSource;
  language: string;
  topic: string;
  sortBy: SortBy;
  searchQuery: string;
}
