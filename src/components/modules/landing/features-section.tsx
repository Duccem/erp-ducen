import { LANDING_FEATURES } from "./config";
import { SectionHeading } from "./section-heading";

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-16 border-b border-foreground/10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-20 md:px-10 md:py-24">
        <SectionHeading
          eyebrow="Features"
          title="Everything the business runs on, in one system"
          description="Each part of the app writes to the same records, so a sale updates stock, a stock count updates margins, and nobody has to key anything twice."
        />

        <div className="grid gap-px bg-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {LANDING_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group flex flex-col gap-4 bg-background p-8 transition-colors hover:bg-foreground/[0.02]"
            >
              <span className="flex size-9 items-center justify-center bg-foreground/[0.06] text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="size-4.5" />
              </span>

              <h3 className="text-base font-semibold tracking-tight">
                {feature.title}
              </h3>

              <p className="text-sm leading-relaxed text-foreground/60">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
