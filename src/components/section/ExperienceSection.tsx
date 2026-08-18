import { SectionLabel } from "@/components/shared/SectionLabelCopy";
import { Button } from "@/components/ui/button";

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-4">
          <SectionLabel
            title="Journey"
            subtitle="Work "
            subtitle2="Experience"
            className="pb-8"
          />
          <div className="card-hover glow p-4 rounded-b-2xl">
            <h3 className="text-lg font-bold uppercase text-primary">
              53
            </h3>
            <div className="text-sm text-muted">
              Projects Completed
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card-hover glow p-4 rounded-b-2xl">
            <h3 className="text-lg font-bold uppercase text-primary">
              Frontend Developer
            </h3>
            <p className="text-md text-white font-bold">XYZ Company</p>
            <p className="text-sm text-muted mt-2">
              Worked on developing and maintaining web applications using React,
              TypeScript, and Tailwind CSS.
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
      </div>
    </section>
  );
}