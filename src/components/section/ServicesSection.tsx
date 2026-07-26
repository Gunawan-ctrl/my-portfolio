import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/data/services";

export function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="container-page">
        <SectionLabel
          title="What I Offer"
          subtitle="My"
          subtitle2="Services"
          className="pb-8"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 ">
          {SERVICES.map((service, index) => (
            <div key={index} className="card card-hover card-body p-6">
              <div className="text-xs font-bold uppercase text-primary border-primary ">
                {service.no} <span>-</span> {service.title}
              </div>
              <div className="flex size-11 items-center rounded-lg bg-blue justify-center bg-background-secondary mt-5">
                <service.icon className="size-6 text-primary" />
              </div>
              <div className="mt-4">
                <p className="font-semibold text-body py-2">{service.title}</p>
                <p className="text-sm text-muted-foreground">
                  {service.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {service.services && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {service.services.map((subService, subIndex) => (
                      <Button
                        key={subIndex}
                        variant="outline"
                        className="px-4 py-2 rounded-full text-sm"
                      >
                        {subService.title}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
