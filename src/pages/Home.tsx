import Hero from '../components/ui/Hero';
import SearchInput from '../components/filters/SearchInput';
import FilterBar from '../components/filters/FilterBar';
import ProjectList from '../components/projects/ProjectList';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      
      <section className="container mx-auto px-4 pb-20">
        <div className="max-w-2xl mx-auto mb-8">
          <SearchInput />
        </div>

        <div className="mb-10">
          <FilterBar />
        </div>

        <ProjectList />
      </section>
    </main>
  );
}
