import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import SectionHeading from './SectionHeading';

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-dark-lighter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Projects"
          subtitle="Some of the things I've built"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
