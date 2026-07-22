import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Star, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { useProjectStore } from '../../hooks/useProjects';

const Hero = () => {
  const { projects } = useProjectStore();
  const today = new Date();
  const totalStars = projects.reduce((sum, p) => sum + p.stars, 0);
  const trendingCount = projects.filter((p) => p.trending).length;

  const stats = [
    { icon: TrendingUp, label: '今日热门', value: projects.length, suffix: '+' },
    { icon: Star, label: '总星标数', value: totalStars, isFormatted: true },
    { icon: Sparkles, label: '趋势项目', value: trendingCount }
  ];

  return (
    <section className="relative pt-28 pb-12 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40" />
      
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
          >
            <Calendar className="w-4 h-4" />
            {format(today, 'yyyy年MM月dd日 EEEE', { locale: zhCN })}
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            今日更新
          </motion.div>

          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
            发现 GitHub &
            <span className="gradient-text animate-gradient"> Vercel </span>
            <br />
            优质开源项目
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            每日精选最热门、最有价值的开源项目，一键直达源码或在线体验，让你的开发者旅程更高效。
          </p>

          <div className="flex flex-wrap justify-center gap-8 mt-10">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="glass-card px-6 py-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="text-2xl font-bold font-display">
                      {stat.isFormatted
                        ? (stat.value >= 1000000
                            ? (stat.value / 1000000).toFixed(1) + 'M'
                            : (stat.value / 1000).toFixed(0) + 'K')
                        : stat.value}
                      {stat.suffix || ''}
                    </p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
