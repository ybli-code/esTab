import { motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles, Zap, RefreshCw, Heart } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Sparkles,
      title: '每日精选',
      description: '自动抓取 GitHub Trending 和 Vercel 热门模板，每天为你呈现最新最火的开源项目'
    },
    {
      icon: Zap,
      title: '快速直达',
      description: '一键访问 GitHub 源码或在线 Demo，无需跳转多个页面，节省你的宝贵时间'
    },
    {
      icon: RefreshCw,
      title: '自动更新',
      description: '通过 Vercel Cron Jobs 或 GitHub Actions 实现每日自动更新，数据永不过时'
    },
    {
      icon: Heart,
      title: '收藏功能',
      description: '收藏你感兴趣的项目，方便日后回顾和查阅，打造专属的优质项目库'
    }
  ];

  return (
    <main className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            关于 TrendHub
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            让优质<span className="gradient-text">开源项目</span>
            <br />
            触手可及
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            TrendHub 是一个专为开发者打造的开源项目发现平台，致力于帮助你高效发现 GitHub 和 Vercel 生态中最热门、最有价值的优质项目。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 mb-12"
        >
          <h2 className="font-display text-2xl font-bold mb-6">项目特性</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8 mb-12"
        >
          <h2 className="font-display text-2xl font-bold mb-6">技术栈</h2>
          <div className="flex flex-wrap gap-3">
            {[
              'React 18',
              'TypeScript',
              'Vite',
              'Tailwind CSS',
              'Framer Motion',
              'Zustand',
              'date-fns',
              'Lucide Icons'
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-muted/50 text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8"
        >
          <h2 className="font-display text-2xl font-bold mb-6">数据来源与部署</h2>
          <div className="space-y-4 text-muted-foreground">
            <p className="leading-relaxed">
              <strong className="text-foreground">数据来源：</strong> GitHub Trending API、Vercel Templates
            </p>
            <p className="leading-relaxed">
              <strong className="text-foreground">自动更新：</strong> 可配置 GitHub Actions 或 Vercel Cron Jobs 实现每日定时数据抓取
            </p>
            <p className="leading-relaxed">
              <strong className="text-foreground">部署推荐：</strong> Vercel 一键部署，支持 Edge Functions 和自动 CI/CD
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="https://github.com/trending"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Github className="w-4 h-4" />
                GitHub Trending
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://vercel.com/templates"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Vercel Templates
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-muted-foreground text-sm mt-12 flex items-center justify-center gap-1"
        >
          Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for the open source community
        </motion.p>
      </div>
    </main>
  );
}
