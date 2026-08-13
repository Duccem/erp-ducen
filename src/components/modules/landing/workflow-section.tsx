import { LANDING_STEPS } from "./config";
import { SectionHeading } from "./section-heading";

export function WorkflowSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 border-b border-foreground/10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-20 md:px-10 md:py-24">
        <SectionHeading
          eyebrow="How it works"
          title="Live in an afternoon, not a quarter"
          description="There is no implementation phase to survive. You create a workspace, put your data in, and start working."
        />

        <ol className="grid gap-px bg-foreground/10 md:grid-cols-3">
          {LANDING_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-4 bg-background p-8"
            >
              <span className="flex size-9 items-center justify-center bg-primary text-sm font-semibold text-primary-foreground">
                {index + 1}
              </span>

              <h3 className="text-base font-semibold tracking-tight">
                {step.title}
              </h3>

              <p className="text-sm leading-relaxed text-foreground/60">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
