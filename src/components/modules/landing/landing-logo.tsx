import { BuildingIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { BRAND_NAME } from "./config";

/**
 * The same square mark the auth and onboarding shells use, so the landing
 * hands off to them without the brand changing shape.
 */
export function LandingLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex w-fit items-center gap-2.5 text-foreground transition-opacity hover:opacity-70",
        className,
      )}
    >
      <span className="flex size-7 items-center justify-center bg-primary text-primary-foreground">
        <BuildingIcon className="size-4" />
      </span>
      <span className="text-sm font-semibold tracking-tight">{BRAND_NAME}</span>
    </Link>
  );
}
