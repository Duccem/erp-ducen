import { BuildingIcon } from "lucide-react";
import Link from "next/link";

export default function OnboardingLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-1 flex-col gap-10 px-6 py-8 md:px-12 md:py-10">
      <Link
        href="/"
        className="flex w-fit items-center gap-2.5 text-foreground transition-opacity hover:opacity-70"
      >
        <span className="flex size-7 items-center justify-center bg-primary text-primary-foreground">
          <BuildingIcon className="size-4" />
        </span>
        <span className="text-sm font-semibold tracking-tight">ERP Ducen</span>
      </Link>

      <main className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-md">{children}</div>
      </main>

      <p className="text-xs text-muted-foreground">
        © {new Date().getFullYear()} ERP Ducen. All rights reserved.
      </p>
    </div>
  );
}

