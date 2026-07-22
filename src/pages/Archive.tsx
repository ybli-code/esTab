import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, FolderOpen } from 'lucide-react';
import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import ProjectCard from '../components/projects/ProjectCard';
import { useProjectStore } from '../hooks/useProjects';
import { cn } from '../lib/utils';

export default function Archive() {
  const { projects } = useProjectStore();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentWeekStart, setCurrentWeekStart] = useState(
    startOfWeek(new Date(), { weekStartsOn: 1 })
  );

  const weekEnd = endOfWeek(currentWeekStart, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: currentWeekStart, end: weekEnd });

  const previousWeek = () => {
    setCurrentWeekStart(subDays(currentWeekStart, 7));
  };

  const nextWeek = () => {
    const nextWeekStart = new Date(currentWeekStart);
    nextWeekStart.setDate(nextWeekStart.getDate() + 7);
    if (nextWeekStart <= new Date()) {
      setCurrentWeekStart(nextWeekStart);
    }
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isFuture = (date: Date) => date > new Date();

  return (
    <main className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
            <FolderOpen className="w-4 h-4" />
            历史归档
          </div>
          <h1 className="font-display text-4xl font-bold mb-4">
            浏览<span className="gradient-text"> 历史热门 </span>项目
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            回顾过去每日精选的优质开源项目，发现错过的精彩
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 mb-10 max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={previousWeek}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <p className="font-display font-semibold text-lg">
                {format(currentWeekStart, 'yyyy年MM月', { locale: zhCN })}
              </p>
              <p className="text-sm text-muted-foreground">
                {format(currentWeekStart, 'MM月dd日', { locale: zhCN })} -{' '}
                {format(weekEnd, 'MM月dd日', { locale: zhCN })}
              </p>
            </div>
            <button
              onClick={nextWeek}
              disabled={weekEnd >= new Date()}
              className={cn(
                'p-2 rounded-lg transition-colors',
                weekEnd >= new Date()
                  ? 'text-muted-foreground/50 cursor-not-allowed'
                  : 'hover:bg-muted'
              )}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {['一', '二', '三', '四', '五', '六', '日'].map((day) => (
              <div
                key={day}
                className="text-center text-xs text-muted-foreground font-medium py-2"
              >
                周{day}
              </div>
            ))}
            {weekDays.map((date) => {
              const isSelected =
                date.getDate() === selectedDate.getDate() &&
                date.getMonth() === selectedDate.getMonth() &&
                date.getFullYear() === selectedDate.getFullYear();
              const future = isFuture(date);
              const today = isToday(date);

              return (
                <button
                  key={date.toISOString()}
                  onClick={() => !future && setSelectedDate(date)}
                  disabled={future}
                  className={cn(
                    'aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-200 relative',
                    future && 'text-muted-foreground/30 cursor-not-allowed',
                    !future && !isSelected && 'hover:bg-muted cursor-pointer',
                    isSelected && 'bg-primary text-background shadow-glow',
                    !isSelected && today && 'ring-2 ring-primary ring-offset-2 ring-offset-background'
                  )}
                >
                  {date.getDate()}
                  {today && !isSelected && (
                    <span className="absolute bottom-1 w-1 h-1 rounded-full bg-primary" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-border flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            当前选择：{format(selectedDate, 'yyyy年MM月dd日 EEEE', { locale: zhCN })}
            {isToday(selectedDate) && (
              <span className="tag tag-primary ml-2">今天</span>
            )}
          </div>
        </motion.div>

        {isToday(selectedDate) ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">历史数据演示</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              当前为演示版本，历史归档功能展示日期选择器界面。实际部署后可通过 GitHub Actions 或 Vercel Cron 每日自动抓取数据存档。
            </p>
          </motion.div>
        )}
      </div>
    </main>
  );
}
