import type { Metadata } from "next";
import Link from "next/link";
import {
  AFTER_AUTH_REDIRECT,
  REDIRECT_PARAM,
  resolveRedirectPath,
  withRedirect,
} from "@/components/modules/auth/config";
import { LoginForm } from "@/components/modules/auth/login-form";

export const metadata: Metadata = {
  title: "Log in · ERP Ducen",
  description: "Log in to your ERP Ducen account.",
};

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const requestedRedirect = resolveRedirectPath(params[REDIRECT_PARAM]);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Welcome back
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your email and password to access your account.
        </p>
      </header>

      <LoginForm redirectTo={requestedRedirect ?? AFTER_AUTH_REDIRECT} />

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href={withRedirect("/signup", requestedRedirect)}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}

