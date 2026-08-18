import { SectionLabel } from "@/components/shared/SectionLabelCopy";
import { Button } from "@/components/ui/button";
import { PROJECTS_CATEGORIES, PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section id="portfolio" className="section">
      <div className="container-page">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <SectionLabel
            title="Portfolio"
            subtitle="Featured"
            subtitle2="Projects"
            className="pb-8"
          />
        </div>
        <div className="flex flex-wrap gap-4 mb-12">
          {PROJECTS_CATEGORIES.map((category) => (
            <Button key={category.id} variant="outline">
              {category.title}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
          <div key={project.id} className="card-hover glow rounded-b-2xl">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-58 object-cover rounded-t-2xl"
            />
            <div className="p-8">
              <h3 className="text-lg font-bold uppercase text-primary">
                {project.title}
              </h3>
              <p className="text-md text-white font-bold">
                {project.description}
              </p>
              <p className="text-sm text-muted mt-2">
                Technologies used: {project.technologies.join(", ")}.
              </p>
              <div className="flex flex-wrap gap-2 mt-4 text-muted">
                <Button variant="outline" size="sm">
                  React.js
                </Button>
                <Button variant="outline" size="sm">
                  TypeScript
                </Button>
                <Button variant="outline" size="sm">
                  Tailwind CSS
                </Button>
              </div>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}