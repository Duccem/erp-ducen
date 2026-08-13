import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inventory · Ducen",
  description: "Manage your inventory.",
};

export default function InventoryPage() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl font-semibold tracking-tight text-balance">
        Sales
      </h1>
      <p className="text-sm text-muted-foreground">
        This is where you can manage your inventory. You can add, edit, and
        remove items, as well as track stock levels and view reports.
      </p>
    </div>
  );
}
