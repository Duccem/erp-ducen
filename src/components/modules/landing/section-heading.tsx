import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Small uppercase label above the title. */
  eyebrow: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  className?: string;
};

/** The shared eyebrow / title / lede stack every landing section opens with. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <span className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-widest text-foreground/50">
        <span aria-hidden="true" className="size-1.5 bg-primary" />
        {eyebrow}
      </span>

      <h2 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-foreground/60">
          {description}
        </p>
      )}
    </div>
  );
}
