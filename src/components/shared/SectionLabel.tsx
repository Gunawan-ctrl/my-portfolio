interface SectionLabelProps {
  title: string;
  subtitle: string;
  subtitle2?: string;
  className?: string;
}

export function SectionLabel({
  title,
  subtitle,
  subtitle2,
  className,
}: SectionLabelProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              {title}
            </span>
            <div className="flex-flex-col text-heading font-bold md:text-5xl">
              {subtitle}
              <span className="text-gradient"> {subtitle2}</span>
            </div>
          </div>
          <div className="subtitle">
            <p className=" flex items-end justify-end text-sm text-muted-foreground">
              Experienced in building responsive, scalable, and modern web
              applications using React, Vue, TypeScript, and Tailwind CSS.
              Passionate about crafting clean user interfaces, optimizing
              performance, and delivering seamless user experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
