CREATE TYPE "public"."customer_status" AS ENUM('active', 'inactive');--> statement-breakpoint
CREATE TYPE "public"."customer_type" AS ENUM('natural', 'juridic');--> statement-breakpoint
CREATE TYPE "public"."tax_condition" AS ENUM('contributor', 'no_contributor', 'free');--> statement-breakpoint
CREATE TABLE "customer" (
	"id" uuid PRIMARY KEY NOT NULL,
	"organization_id" uuid,
	"name" text,
	"legal_name" text,
	"customer_type" "customer_type" DEFAULT 'juridic',
	"document_number" text,
	"tax_condition" "tax_condition" DEFAULT 'contributor',
	"address" text,
	"phone" text,
	"email" text,
	"credit_limit" real DEFAULT 0,
	"credit_days" integer DEFAULT 0,
	"status" "customer_status" DEFAULT 'active',
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "customer_address" (
	"id" uuid PRIMARY KEY NOT NULL,
	"customer_id" uuid,
	"address" text,
	"city" text,
	"state" text,
	"country" text DEFAULT 'Venezuela',
	"postal_code" text,
	"is_default" boolean DEFAULT true
);
--> statement-breakpoint
CREATE TABLE "customer_contact" (
	"id" uuid PRIMARY KEY NOT NULL,
	"customer_id" uuid,
	"name" text,
	"phone" text,
	"email" text
);
--> statement-breakpoint
ALTER TABLE "customer_address" ADD CONSTRAINT "customer_address_customer_id_customer_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customer"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_contact" ADD CONSTRAINT "customer_contact_customer_id_customer_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customer"("id") ON DELETE no action ON UPDATE no action;