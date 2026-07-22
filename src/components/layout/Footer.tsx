import { Github, Twitter, Heart, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-border/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-background" />
              </div>
              <span className="font-display font-bold text-lg gradient-text">TrendHub</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
              每日更新 GitHub 和 Vercel 优质开源项目，帮助开发者发现最热门、最有价值的开源工具和框架。
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-muted-foreground/20 transition-colors text-muted-foreground hover:text-foreground"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-muted-foreground/20 transition-colors text-muted-foreground hover:text-foreground"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  今日热门
                </a>
              </li>
              <li>
                <a href="/archive" className="text-muted-foreground hover:text-primary transition-colors">
                  历史归档
                </a>
              </li>
              <li>
                <a href="https://github.com/trending" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  GitHub Trending
                </a>
              </li>
              <li>
                <a href="https://vercel.com/templates" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  Vercel Templates
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">资源</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  关于我们
                </a>
              </li>
              <li>
                <a href="https://docs.github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  GitHub API
                </a>
              </li>
              <li>
                <a href="https://vercel.com/docs" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  Vercel Docs
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © 2026 TrendHub. Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for developers
          </p>
          <p className="text-sm text-muted-foreground">
            数据更新于 {new Date().toLocaleDateString('zh-CN')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
