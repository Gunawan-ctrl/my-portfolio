export function SkillsSection() {
  return (
    <section className="max-w-7xl mx-auto flex flex-col justify-center min-h-[40vh]">
      <div className="max-w-3xl space-y-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-none">
          Skills
        </h2>
        <p className="text-xl text-muted-foreground">
          Here are some of the skills I have acquired and mastered over the
          years.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"></div>
      </div>
    </section>
  );
}
