import { Search, X } from 'lucide-react';
import { useProjectStore } from '../../hooks/useProjects';

const SearchInput = () => {
  const { filters, setSearchQuery } = useProjectStore();

  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
      </div>
      <input
        type="text"
        placeholder="搜索项目名称、描述或标签..."
        value={filters.searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-12 pr-10 py-3 rounded-xl bg-muted/50 border border-border focus:border-primary/50 focus:bg-card focus:shadow-glow outline-none transition-all duration-300 placeholder:text-muted-foreground"
      />
      {filters.searchQuery && (
        <button
          onClick={() => setSearchQuery('')}
          className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
