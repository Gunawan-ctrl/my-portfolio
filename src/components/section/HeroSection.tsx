import heroImage from "@/assets/image.png";
import { Button } from "@/components/ui/button";
import { HERO_STATS } from "@/data/hero-stats";

export function Hero() {
  return (
    <section
      id="home"
      className="section min-h-screen flex items-center overflow-hidden"
    >
      <div className="container-page">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          {/* Left */}
          <div className="space-y-8">
            <div className="badge badge-success w-fit mt-4 md:mt-0">
              ✦ Available for Freelance Projects
            </div>

            <div className="space-y-4">
              <h1 className="text-heading font-black leading-tight lg:text-7xl">
                Hello, I'm <span className="text-gradient">Gunawan.</span>
              </h1>

              <h2 className="text-title font-bold lg:text-4xl">
                Frontend Developer
              </h2>

              <p className="max-w-xl text-body leading-8 text-secondary">
                I build modern, fast, and responsive web applications using
                React, Vue, TypeScript, and Tailwind CSS with a strong focus on
                user experience and clean architecture.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="default" size="sm" className="btn-primary">
                View My Work
              </Button>

              <Button variant="ghost" size="sm" className="btn-outline">
                Let's Talk
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 border-t border-border pt-8">
              {HERO_STATS.map((item) => (
                <div key={item.id}>
                  <h3 className="text-3xl font-bold text-primary">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-sm text-muted">{item.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}

          <div className="flex justify-center lg:justify-end">
            <div className="card card-hover glow p-4 max-w-md">
              <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-surface to-background">
                <img
                  src={heroImage}
                  alt="Gunawan"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
