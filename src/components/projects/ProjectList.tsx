import { useProjectStore } from '../../hooks/useProjects';
import ProjectCard from './ProjectCard';
import { Search } from 'lucide-react';

const ProjectList = () => {
  const { getFilteredProjects } = useProjectStore();
  const projects = getFilteredProjects();

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
          <Search className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">没有找到匹配的项目</h3>
        <p className="text-muted-foreground">尝试调整筛选条件或搜索关键词</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
};

export default ProjectList;
