import { relations } from "drizzle-orm";
import { pgEnum, pgTable } from "drizzle-orm/pg-core";
import { v7 } from "uuid";

export const customer_type = pgEnum("customer_type", ["natural", "juridic"]);
export const tax_condition = pgEnum("tax_condition", [
  "contributor",
  "no_contributor",
  "free",
]);
export const customer_status = pgEnum("customer_status", [
  "active",
  "inactive",
]);

export const customer = pgTable("customer", (table) => ({
  id: table.uuid().primaryKey().$defaultFn(v7),
  organization_id: table.uuid(),
  name: table.text(),
  legal_name: table.text(),
  customer_type: customer_type().default("juridic"),
  document_number: table.text(),
  tax_condition: tax_condition().default("contributor"),
  address: table.text(),
  phone: table.text(),
  email: table.text(),
  credit_limit: table.real().default(0),
  credit_days: table.integer().default(0),
  status: customer_status().default("active"),
  created_at: table.timestamp().defaultNow().notNull(),
  updated_at: table
    .timestamp()
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
}));

export const customer_contact = pgTable("customer_contact", (table) => ({
  id: table.uuid().primaryKey().$defaultFn(v7),
  customer_id: table.uuid().references(() => customer.id),
  name: table.text(),
  phone: table.text(),
  email: table.text(),
}));

export const customer_address = pgTable("customer_address", (table) => ({
  id: table.uuid().primaryKey().$defaultFn(v7),
  customer_id: table.uuid().references(() => customer.id),
  address: table.text(),
  city: table.text(),
  state: table.text(),
  country: table.text().default("Venezuela"),
  postal_code: table.text(),
  is_default: table.boolean().default(true),
}));

export const customer_relations = relations(customer, ({ many }) => ({
  contacts: many(customer_contact),
  addresses: many(customer_address),
}));

export const customer_contact_relations = relations(
  customer_contact,
  ({ one }) => ({
    customer: one(customer, {
      fields: [customer_contact.customer_id],
      references: [customer.id],
    }),
  }),
);

export const customer_address_relations = relations(
  customer_address,
  ({ one }) => ({
    customer: one(customer, {
      fields: [customer_address.customer_id],
      references: [customer.id],
    }),
  }),
);
