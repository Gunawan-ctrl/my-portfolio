import { Button } from "@/components/ui/button";
import heroImage from "@/assets/image.png";
import { HERO_STATS } from "@/data/hero-stats";

export function Hero() {
  return (
    <section className="max-w-7xl my-6 mx-auto flex flex-col justify-center min-h-[50vh]">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="max-w-3xl space-y-6">
          <div className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-none text-white">
            Hello, I'm <span className="text-foreground">Gunawan.</span>
          </div>
          <div className="text-3xl text-foreground font-bold">
            I'm a Frontend Developer
          </div>
          <p className="text-xl text-muted-foreground">
            I am a passionate frontend developer with a strong focus on creating
            visually appealing and user-friendly web applications. I specialize
            in crafting responsive designs, implementing interactive features,
            and optimizing performance to deliver seamless user experiences.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="rounded-full bg-foreground">
              <a href="#projects">View My Work</a>
            </Button>
            <Button
              size="lg"
              className="rounded-full border-2 bg-transparent text-white border-grey-500 hover:text-background"
            >
              Let's talk
            </Button>
          </div>

          <div className="flex items-center gap-8 pt-6 divide-x divide-neutral-800">
            {HERO_STATS.map((stat) => (
              <div key={stat.id} className="flex flex-col gap-1 pr-8">
                <h2 className="text-4xl font-bold text-foreground">
                  {stat.value}
                </h2>
                <div className="text-lg text-muted-foreground">
                  {stat.title}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="pt-4 flex justify-center lg:justify-end">
          <div className="relative w-fit pr-4">
            <div className="relative md:p-3 rounded-[36px] border border-slate-800/80 bg-slate-950/40 backdrop-blur-sm shadow-2xl">
              <div className="relative w-full h-full md:w-80 md:h-[400px] lg:w-105 rounded-[28px] overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/50">
                <img src={heroImage} alt="Gunawan" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
