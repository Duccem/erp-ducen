import type { Metadata } from "next";
import Link from "next/link";
import {
  REDIRECT_PARAM,
  resolveRedirectPath,
  SETUP_ORGANIZATION_PATH,
  withRedirect,
} from "@/components/modules/auth/config";
import { SignupForm } from "@/components/modules/auth/signup-form";

export const metadata: Metadata = {
  title: "Sign up · ERP Ducen",
  description: "Create your ERP Ducen account.",
};

export default async function SignupPage({
  searchParams,
}: PageProps<"/signup">) {
  const params = await searchParams;
  // No explicit destination means this sign-up did not come from an
  // invitation, so the new user goes on to create their own organization.
  const requestedRedirect = resolveRedirectPath(params[REDIRECT_PARAM]);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Create your account
        </h1>
        <p className="text-sm text-muted-foreground">
          Start searching, saving and closing on properties in minutes.
        </p>
      </header>

      <SignupForm redirectTo={requestedRedirect ?? SETUP_ORGANIZATION_PATH} />

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={withRedirect("/login", requestedRedirect)}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}

