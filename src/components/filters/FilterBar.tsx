import { Flame, Star, Clock, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { useProjectStore } from '../../hooks/useProjects';
import { allLanguages, allTopics } from '../../data/mockProjects';
import { cn } from '../../lib/utils';
import type { SortBy } from '../../types';

const FilterBar = () => {
  const { filters, setSource, setLanguage, setTopic, setSortBy, resetFilters } =
    useProjectStore();

  const sources = [
    { value: 'all', label: '全部来源' },
    { value: 'github', label: 'GitHub' },
    { value: 'vercel', label: 'Vercel' }
  ] as const;

  const sortOptions: { value: SortBy; label: string; icon: typeof Flame }[] = [
    { value: 'trending', label: '今日趋势', icon: Flame },
    { value: 'stars', label: '最多星标', icon: Star },
    { value: 'newest', label: '最近更新', icon: Clock }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex flex-wrap gap-2">
          {sources.map((source) => (
            <motion.button
              key={source.value}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSource(source.value)}
              className={cn(
                'filter-pill',
                filters.source === source.value
                  ? 'filter-pill-active'
                  : 'filter-pill-inactive'
              )}
            >
              {source.label}
            </motion.button>
          ))}
        </div>

        <div className="flex-1" />

        <div className="flex flex-wrap gap-2">
          {sortOptions.map((option) => {
            const Icon = option.icon;
            return (
              <motion.button
                key={option.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSortBy(option.value)}
                className={cn(
                  'filter-pill flex items-center gap-1.5',
                  filters.sortBy === option.value
                    ? 'filter-pill-active'
                    : 'filter-pill-inactive'
                )}
              >
                <Icon className="w-4 h-4" />
                {option.label}
              </motion.button>
            );
          })}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={resetFilters}
            className="filter-pill filter-pill-inactive flex items-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4" />
            重置
          </motion.button>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wider">
            编程语言
          </p>
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
            {allLanguages.map((lang) => (
              <motion.button
                key={lang}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setLanguage(lang)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-sm transition-all duration-200 whitespace-nowrap',
                  filters.language === lang
                    ? 'bg-secondary/20 text-secondary border border-secondary/40'
                    : 'bg-muted/30 text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {lang}
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wider">
            分类标签
          </p>
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
            {allTopics.map((topic) => (
              <motion.button
                key={topic}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setTopic(topic)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-sm transition-all duration-200 whitespace-nowrap',
                  filters.topic === topic
                    ? 'bg-accent/20 text-accent border border-accent/40'
                    : 'bg-muted/30 text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                #{topic}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
