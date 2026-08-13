import Link from "next/link";
import { AFTER_AUTH_REDIRECT } from "@/components/modules/auth/config";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LOGIN_PATH, SIGNUP_PATH } from "./config";

type LandingAuthActionsProps = {
  /** A signed-in visitor gets one way forward: back into the app. */
  isAuthenticated: boolean;
  /** Stretches the buttons to fill their container, for the mobile drawer. */
  block?: boolean;
  className?: string;
};

/**
 * The header's call to action. Signed out it offers both doors — log in for
 * people who have an account, try out for people who do not. Signed in there
 * is nothing to choose, so it collapses to a single link to the dashboard.
 */
export function LandingAuthActions({
  isAuthenticated,
  block = false,
  className,
}: LandingAuthActionsProps) {
  const buttonClassName = block ? "w-full" : undefined;

  if (isAuthenticated) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Button
          size="sm"
          className={buttonClassName}
          render={<Link href={AFTER_AUTH_REDIRECT} />}
        >
          Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button
        variant="ghost"
        size="sm"
        className={buttonClassName}
        render={<Link href={LOGIN_PATH} />}
      >
        Log in
      </Button>
      <Button
        size="sm"
        className={buttonClassName}
        render={<Link href={SIGNUP_PATH} />}
        nativeButton={false}
      >
        Try out
      </Button>
    </div>
  );
}

