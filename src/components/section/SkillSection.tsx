import { SectionLabel } from "@/components/shared/SectionLabel";
import { SKILLS, FAMILIAR_SKILLS } from "@/data/skill";
import { Button } from "@/components/ui/button";

export function SkillsSection() {
  return (
    <section id="skills" className="section bg-background-secondary py-8">
      <div className="container-page">
        <SectionLabel
          title="My Expertise"
          subtitle="Skills &"
          subtitle2="Technologies"
          className="pb-8"
        />
        <div className="grid gap-6 md:grid-cols-2 ">
          {SKILLS.map((skill) => (
            <div key={skill.title} className="card card-hover p-4">
              <div className="text-xs uppercase tracking-widest text-muted">
                {skill.title}
              </div>
              <div className="text-md font-semibold ">
                {skill.skills.join(", ")}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-0 md:mt-12">
          <div className="text-xs font-bold text-muted-foreground uppercase my-4">
            Also Familiar With
          </div>
          <div className="mt-2 flex flex-wrap gap-2 text-sm font-medium text-muted-foreground">
            {FAMILIAR_SKILLS.map((skill) => (
              <Button
                variant="outline"
                size="xs"
                className=" px-4 py-2 rounded-full border-primary"
                key={skill}
              >
                {skill}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
