import { BuildingIcon } from "lucide-react";
import Link from "next/link";

const highlights = [
  "Manage your business from anywhere",
  "Stock, orders and invoices in one place",
  "Get paid faster with integrated payments",
];

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-svh flex-1 lg:grid-cols-2">
      <div className="flex flex-col gap-10 px-6 py-8 md:px-12 md:py-10">
        <Link
          href="/"
          className="flex w-fit items-center gap-2.5 text-foreground transition-opacity hover:opacity-70"
        >
          <span className="flex size-7 items-center justify-center bg-primary text-primary-foreground">
            <BuildingIcon className="size-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight">
            ERP-Ducen
          </span>
        </Link>

        <main className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">{children}</div>
        </main>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} ERP-Ducen
        </p>
      </div>

      <aside className="relative hidden overflow-hidden bg-primary px-12 py-10 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        {/* Blueprint grid — decorative only. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:56px_56px]"
        />

        <span className="relative text-xs uppercase tracking-widest opacity-70">
          All-in-one workspace for your business
        </span>

        <div className="relative flex flex-col gap-6">
          <h2 className="max-w-lg text-4xl font-semibold leading-tight tracking-tight text-balance">
            A better way to manage your business
          </h2>
          <p className="max-w-md text-base leading-relaxed opacity-80">
            Manage your business from anywhere with ERP-Ducen. Our all-in-one
            platform helps you streamline operations, track performance, and
            grow your business with ease.
          </p>
        </div>

        <ul className="relative flex flex-col gap-3 border-t border-current/25 pt-6">
          {highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-3 text-sm">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 bg-current opacity-70"
              />
              <span className="opacity-90">{highlight}</span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

