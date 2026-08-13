import { CheckIcon } from "lucide-react";
import Link from "next/link";
import { AFTER_AUTH_REDIRECT } from "@/components/modules/auth/config";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LANDING_PLANS, SALES_EMAIL, SIGNUP_PATH } from "./config";
import { SectionHeading } from "./section-heading";

export function PricingSection({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) {
  const selfServeHref = isAuthenticated ? AFTER_AUTH_REDIRECT : SIGNUP_PATH;

  return (
    <section
      id="pricing"
      className="scroll-mt-16 border-b border-foreground/10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-20 md:px-10 md:py-24">
        <SectionHeading
          eyebrow="Pricing"
          title="Priced per workspace, not per seat"
          description="Start free and stay free until the team outgrows it. Every plan includes the full product — the limits are on people, not on features you need."
          align="center"
          className="mx-auto items-center text-center"
        />

        <div className="grid gap-px bg-foreground/10 lg:grid-cols-3">
          {LANDING_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "flex flex-col gap-8 p-8",
                plan.featured
                  ? "bg-foreground/[0.03] ring-1 ring-inset ring-primary"
                  : "bg-background",
              )}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold uppercase tracking-widest">
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span className="bg-primary px-2 py-1 text-[10px] font-medium uppercase tracking-widest text-primary-foreground">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-xs text-foreground/50">
                    {plan.cadence}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-foreground/60">
                  {plan.description}
                </p>
              </div>

              <ul className="flex flex-1 flex-col gap-3 border-t border-foreground/10 pt-6">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm"
                  >
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="text-foreground/70">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                variant={plan.featured ? "default" : "outline"}
                render={
                  <Link
                    href={
                      plan.contactSales
                        ? `mailto:${SALES_EMAIL}`
                        : selfServeHref
                    }
                  />
                }
                nativeButton={false}
              >
                {plan.contactSales || !isAuthenticated
                  ? plan.cta
                  : "Go to dashboard"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

