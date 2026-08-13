import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sales · Ducen",
  description: "Manage your sales.",
};

export default function SalesPage() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl font-semibold tracking-tight text-balance">
        Sales
      </h1>
      <p className="text-sm text-muted-foreground">
        This is where you can manage your sales. You can add, edit, and remove
        sales records, as well as view reports and track performance.
      </p>
    </div>
  );
}

