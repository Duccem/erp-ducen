import { ArrowRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";
import { AFTER_AUTH_REDIRECT } from "@/components/modules/auth/config";
import { Button } from "@/components/ui/button";
import { AppPreview } from "./app-preview";
import { LOGIN_PATH, SIGNUP_PATH } from "./config";

const REASSURANCES = [
  "No credit card required",
  "Set up in minutes",
  "Cancel whenever",
];

export function HeroSection({ isAuthenticated }: { isAuthenticated: boolean }) {
  return (
    <section className="relative overflow-hidden border-b border-foreground/10">
      {/* Blueprint grid — decorative, and the same motif as the auth screens. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-foreground opacity-[0.06] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-14 px-6 py-20 text-center md:px-10 md:py-28">
        <div className="flex flex-col items-center gap-6">
          <span className="flex items-center gap-2.5 border border-foreground/10 px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-foreground/60">
            <span aria-hidden="true" className="size-1.5 bg-primary" />
            All-in-one workspace for your business
          </span>

          <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
            Run your whole business from one place
          </h1>

          <p className="max-w-xl text-pretty text-base leading-relaxed text-foreground/60 md:text-lg">
            Stock, orders, invoices and customers in a single system your whole
            team can work in. No spreadsheets to reconcile, no month-end
            surprises.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {isAuthenticated ? (
              <Button
                size="lg"
                render={<Link href={AFTER_AUTH_REDIRECT} />}
                nativeButton={false}
              >
                Go to dashboard
                <ArrowRightIcon />
              </Button>
            ) : (
              <>
                <Button
                  size="lg"
                  render={<Link href={SIGNUP_PATH} />}
                  nativeButton={false}
                >
                  Try it out free
                  <ArrowRightIcon />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  render={<Link href={LOGIN_PATH} />}
                >
                  Log in
                </Button>
              </>
            )}
          </div>

          {!isAuthenticated && (
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {REASSURANCES.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs text-foreground/50"
                >
                  <CheckIcon className="size-3.5 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="w-full max-w-4xl text-left">
          <AppPreview />
        </div>
      </div>
    </section>
  );
}

