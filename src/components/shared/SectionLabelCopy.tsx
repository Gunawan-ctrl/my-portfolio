interface SectionLabelProps {
  title: string;
  subtitle: string;
  subtitle2?: string;
  description?: string;
  className?: string;
}

export function SectionLabel({
  title,
  subtitle,
  subtitle2,
  description,
  className,
}: SectionLabelProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      {/* <div className="flex items-center justify-between gap-3">
        <div className="grid grid-cols-1 md:grid-cols-2"> */}
          <div>
            <div className="mt-6 md:mt-0 text-xs font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-2 mb-2">
              <span className="h-[0.5px] w-6 bg-cyan-400"></span> {title}
            </div>
            <div className="flex-flex-col text-heading font-bold md:text-5xl">
              {subtitle}
              <span className="text-gradient"> {subtitle2}</span>
            </div>
          </div>
          <div className="description">
            <p className=" flex items-end justify-end text-sm text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
    //   </div>
    // </div>
  );
}
