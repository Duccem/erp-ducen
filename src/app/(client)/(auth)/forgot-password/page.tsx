import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/modules/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot password · Real State",
  description: "Reset the password for your Real State account.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Forgot your password?
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter the email on your account and we will send you a link to set a
          new password.
        </p>
      </header>

      <ForgotPasswordForm />
    </div>
  );
}
