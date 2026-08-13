import { LANDING_TESTIMONIALS } from "./config";
import { SectionHeading } from "./section-heading";

export function TestimonialsSection() {
  return (
    <section className="border-b border-foreground/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-20 md:px-10 md:py-24">
        <SectionHeading
          eyebrow="Customers"
          title="Teams that stopped chasing numbers"
        />

        <div className="grid gap-px bg-foreground/10 md:grid-cols-2">
          {LANDING_TESTIMONIALS.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex flex-col justify-between gap-8 bg-background p-8"
            >
              <blockquote className="text-lg leading-relaxed tracking-tight text-balance">
                “{testimonial.quote}”
              </blockquote>

              <figcaption className="flex items-center gap-3 border-t border-foreground/10 pt-6">
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center bg-foreground/[0.06] text-xs font-semibold tracking-tight"
                >
                  {testimonial.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-medium tracking-tight">
                    {testimonial.name}
                  </span>
                  <span className="text-xs text-foreground/50">
                    {testimonial.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
