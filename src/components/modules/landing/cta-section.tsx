import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { AFTER_AUTH_REDIRECT } from "@/components/modules/auth/config";
import { Button } from "@/components/ui/button";
import { LOGIN_PATH, SIGNUP_PATH } from "./config";

export function CtaSection({ isAuthenticated }: { isAuthenticated: boolean }) {
  return (
    <section className="border-b border-foreground/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-6 py-20 text-center md:px-10 md:py-24">
        <div className="flex flex-col items-center gap-4">
          <span aria-hidden="true" className="size-2 bg-primary" />
          <h2 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            {isAuthenticated
              ? "Your workspace is waiting"
              : "Start running the business from one place"}
          </h2>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-foreground/60">
            {isAuthenticated
              ? "Pick up where you left off — stock, orders and customers are all where you left them."
              : "Create your organization, invite your team, and close your next month without a single spreadsheet."}
          </p>
        </div>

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
              <Button size="lg" render={<Link href={SIGNUP_PATH} />}>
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
      </div>
    </section>
  );
}

