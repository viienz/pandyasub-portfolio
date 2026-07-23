import { SectionHeading } from "../ui/section-heading";
import { ProjectCard } from "../ui/project-card";
import { FadeIn } from "../ui/fade-in";
import { projects } from "@/data/projects";

export function ProjectsPreview() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <FadeIn>
          <SectionHeading 
            title="Featured Work" 
            subtitle="A selection of things I've built and tested." 
          />
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {projects.map((project, index) => (
            <FadeIn 
              key={project.slug} 
              delay={0.2 + index * 0.1} 
              direction="up" 
              className="h-full"
            >
              <ProjectCard 
                title={project.title}
                tagline={project.tagline}
                badges={project.badges}
                slug={project.slug}
                className="h-full"
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
