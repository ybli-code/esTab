import { create } from 'zustand';
import { mockProjects } from '../data/mockProjects';
import type { Project, FilterState, SortBy } from '../types';

interface ProjectStore {
  projects: Project[];
  favorites: string[];
  filters: FilterState;
  isLoading: boolean;
  setSource: (source: 'all' | 'github' | 'vercel') => void;
  setLanguage: (language: string) => void;
  setTopic: (topic: string) => void;
  setSortBy: (sortBy: SortBy) => void;
  setSearchQuery: (query: string) => void;
  toggleFavorite: (projectId: string) => void;
  resetFilters: () => void;
  getFilteredProjects: () => Project[];
}

const initialFilters: FilterState = {
  source: 'all',
  language: '全部语言',
  topic: '全部',
  sortBy: 'trending',
  searchQuery: ''
};

export const useProjectStore = create<ProjectStore>((set, get) => ({
  projects: mockProjects,
  favorites: [],
  filters: initialFilters,
  isLoading: false,

  setSource: (source) =>
    set((state) => ({
      filters: { ...state.filters, source }
    })),

  setLanguage: (language) =>
    set((state) => ({
      filters: { ...state.filters, language }
    })),

  setTopic: (topic) =>
    set((state) => ({
      filters: { ...state.filters, topic }
    })),

  setSortBy: (sortBy) =>
    set((state) => ({
      filters: { ...state.filters, sortBy }
    })),

  setSearchQuery: (searchQuery) =>
    set((state) => ({
      filters: { ...state.filters, searchQuery }
    })),

  toggleFavorite: (projectId) =>
    set((state) => {
      const isFavorited = state.favorites.includes(projectId);
      return {
        favorites: isFavorited
          ? state.favorites.filter((id) => id !== projectId)
          : [...state.favorites, projectId]
      };
    }),

  resetFilters: () => set({ filters: initialFilters }),

  getFilteredProjects: () => {
    const { projects, filters } = get();
    let filtered = [...projects];

    if (filters.source !== 'all') {
      filtered = filtered.filter((p) => p.source === filters.source);
    }

    if (filters.language !== '全部语言') {
      filtered = filtered.filter((p) => p.language === filters.language);
    }

    if (filters.topic !== '全部') {
      filtered = filtered.filter((p) => p.topics.includes(filters.topic));
    }

    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.fullName.toLowerCase().includes(query) ||
          p.topics.some((t) => t.toLowerCase().includes(query))
      );
    }

    switch (filters.sortBy) {
      case 'stars':
        filtered.sort((a, b) => b.stars - a.stars);
        break;
      case 'trending':
        filtered.sort((a, b) => (b.starsToday || 0) - (a.starsToday || 0));
        break;
      case 'newest':
        filtered.sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
        break;
    }

    return filtered;
  }
}));
