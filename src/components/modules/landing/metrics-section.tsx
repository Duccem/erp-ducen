import { LANDING_METRICS } from "./config";

export function MetricsSection() {
  return (
    <section className="relative overflow-hidden border-b border-foreground/10 bg-primary text-primary-foreground">
      {/* Blueprint grid — decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:56px_56px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 md:grid-cols-4 md:px-10">
        {LANDING_METRICS.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-2">
            <span className="text-4xl font-semibold tracking-tight">
              {metric.value}
            </span>
            <span className="text-sm leading-relaxed opacity-80">
              {metric.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
