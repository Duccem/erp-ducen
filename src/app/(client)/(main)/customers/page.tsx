import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customers · Ducen",
  description: "Manage your customers.",
};

export default function CustomersPage() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl font-semibold tracking-tight text-balance">
        Customers
      </h1>
      <p className="text-sm text-muted-foreground">
        This is where you can manage your customers. You can add, edit, and
        remove customer information, as well as view their purchase history and
        contact details.
      </p>
    </div>
  );
}
