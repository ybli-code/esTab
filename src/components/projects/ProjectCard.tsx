import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  GitFork,
  ExternalLink,
  Github,
  Heart,
  Flame,
  Triangle,
  Loader2
} from 'lucide-react';
import type { Project } from '../../types';
import { useProjectStore } from '../../hooks/useProjects';
import { formatNumber } from '../../lib/utils';
import { cn } from '../../lib/utils';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const { favorites, toggleFavorite } = useProjectStore();
  const [imageLoaded, setImageLoaded] = useState(false);
  const isFavorited = favorites.includes(project.id);

  const SourceIcon = project.source === 'github' ? Github : Triangle;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="glass-card overflow-hidden group cursor-pointer flex flex-col"
    >
      <div className="relative h-48 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        )}
        {project.previewImage && (
          <img
            src={project.previewImage}
            alt={project.name}
            onLoad={() => setImageLoaded(true)}
            className={cn(
              'w-full h-full object-cover transition-all duration-500 group-hover:scale-110',
              !imageLoaded && 'opacity-0'
            )}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        <div className="absolute top-3 left-3 flex gap-2">
          <span
            className={cn(
              'tag',
              project.source === 'github' ? 'tag-primary' : 'tag-secondary'
            )}
          >
            <SourceIcon className="w-3 h-3" />
            {project.source === 'github' ? 'GitHub' : 'Vercel'}
          </span>
          {project.featured && (
            <span className="tag tag-accent">
              <Flame className="w-3 h-3" />
              精选
            </span>
          )}
          {project.trending && project.starsToday && (
            <span className="tag bg-green-500/15 text-green-400 border border-green-500/25">
              <Flame className="w-3 h-3" />
              +{formatNumber(project.starsToday)} 今日
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(project.id);
          }}
          className={cn(
            'absolute top-3 right-3 p-2 rounded-full transition-all duration-300',
            isFavorited
              ? 'bg-red-500/20 text-red-400'
              : 'bg-background/50 backdrop-blur text-muted-foreground hover:text-red-400 hover:bg-red-500/20'
          )}
        >
          <Heart
            className={cn('w-4 h-4', isFavorited && 'fill-current')}
          />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-semibold text-lg group-hover:text-primary transition-colors">
            {project.name}
          </h3>
          <span className="flex items-center gap-1 text-sm text-yellow-500 font-medium shrink-0">
            <Star className="w-4 h-4 fill-current" />
            {formatNumber(project.stars)}
          </span>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          <span className="tag bg-muted/50 text-muted-foreground">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: project.languageColor }}
            />
            {project.language}
          </span>
          {project.topics.slice(0, 3).map((topic) => (
            <span
              key={topic}
              className="tag bg-muted/30 text-muted-foreground text-xs"
            >
              #{topic}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-4 border-t border-border/50">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="btn-primary flex-1 text-sm py-2"
          >
            <Github className="w-4 h-4" />
            查看源码
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn-secondary text-sm py-2 px-4"
              title="在线体验"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {project.forks !== undefined && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground ml-auto">
              <GitFork className="w-3.5 h-3.5" />
              {formatNumber(project.forks)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
