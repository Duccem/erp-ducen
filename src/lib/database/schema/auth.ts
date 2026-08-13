import { relations } from "drizzle-orm";
import { index, pgTable } from "drizzle-orm/pg-core";

import { v7 } from "uuid";

export const user = pgTable("user", (table) => ({
  id: table.uuid("id").primaryKey().$defaultFn(v7),
  name: table.text("name").notNull(),
  email: table.text("email").notNull().unique(),
  emailVerified: table.boolean("email_verified").default(false).notNull(),
  image: table.text("image"),
  role: table.text("role"),
  banned: table.boolean("banned").default(false).notNull(),
  phone: table.text("phone"),
  banReason: table.text("ban_reason"),
  banExpires: table.timestamp("ban_expires"),
  createdAt: table.timestamp("created_at").defaultNow().notNull(),
  updatedAt: table
    .timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
}));

export const session = pgTable(
  "session",
  (table) => ({
    id: table.uuid("id").primaryKey().$defaultFn(v7),
    expiresAt: table.timestamp("expires_at").notNull(),
    token: table.text("token").notNull().unique(),
    createdAt: table.timestamp("created_at").defaultNow().notNull(),
    updatedAt: table
      .timestamp("updated_at")
      .$onUpdate(() => new Date())
      .notNull(),
    ipAddress: table.text("ip_address"),
    userAgent: table.text("user_agent"),
    userId: table
      .uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    activeOrganizationId: table.uuid("active_organization_id"),
    impersonatedBy: table.uuid("impersonated_by").references(() => user.id),
  }),
  (table) => [index("session_userId_idx").on(table.userId)],
);

export const account = pgTable(
  "account",
  (table) => ({
    id: table.uuid("id").primaryKey().$defaultFn(v7),
    accountId: table.text("account_id").notNull(),
    providerId: table.text("provider_id").notNull(),
    userId: table
      .uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: table.text("access_token"),
    refreshToken: table.text("refresh_token"),
    idToken: table.text("id_token"),
    accessTokenExpiresAt: table.timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: table.timestamp("refresh_token_expires_at"),
    scope: table.text("scope"),
    password: table.text("password"),
    createdAt: table.timestamp("created_at").defaultNow().notNull(),
    updatedAt: table
      .timestamp("updated_at")
      .$onUpdate(() => new Date())
      .notNull(),
  }),
  (table) => [index("account_userId_idx").on(table.userId)],
);

export const verification = pgTable(
  "verification",
  (table) => ({
    id: table.uuid("id").primaryKey().$defaultFn(v7),
    identifier: table.text("identifier").notNull(),
    value: table.text("value").notNull(),
    expiresAt: table.timestamp("expires_at").notNull(),
    createdAt: table.timestamp("created_at").defaultNow().notNull(),
    updatedAt: table
      .timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  }),
  (table) => [index("verification_identifier_idx").on(table.identifier)],
);

export const organization = pgTable(
  "organization",
  (table) => ({
    id: table.uuid("id").primaryKey().$defaultFn(v7),
    name: table.text("name").notNull(),
    slug: table.text("slug").notNull().unique(),
    logo: table.text("logo"),
    metadata: table.text("metadata"),
    createdAt: table.timestamp("created_at").defaultNow().notNull(),
  }),
  (table) => [index("organization_slug_idx").on(table.slug)],
);

export const member = pgTable(
  "member",
  (table) => ({
    id: table.uuid("id").primaryKey().defaultRandom(),
    userId: table
      .uuid("user_id")
      .notNull()
      .references(() => user.id),
    organizationId: table
      .uuid("organization_id")
      .notNull()
      .references(() => organization.id),
    role: table.text("role").notNull(),
    createdAt: table.timestamp("created_at").defaultNow().notNull(),
  }),
  (table) => [
    index("member_user_org_idx").on(table.userId, table.organizationId),
  ],
);

export const invitation = pgTable("invitation", (table) => ({
  id: table.uuid("id").primaryKey().defaultRandom(),
  email: table.text("email").notNull(),
  inviterId: table
    .uuid("inviter_id")
    .notNull()
    .references(() => user.id),
  organizationId: table
    .uuid("organization_id")
    .notNull()
    .references(() => organization.id),
  role: table.text("role").notNull(),
  status: table.text("status").notNull(),
  expiresAt: table.timestamp("expires_at").notNull(),
  createdAt: table.timestamp("created_at").defaultNow().notNull(),
}));

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
  members: many(member),
  invites: many(invitation),
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));

export const organizationRelations = relations(organization, ({ many }) => ({
  members: many(member),
  invitations: many(invitation),
}));

export const memberRelations = relations(member, ({ one }) => ({
  organization: one(organization, {
    fields: [member.organizationId],
    references: [organization.id],
  }),
  user: one(user, {
    fields: [member.userId],
    references: [user.id],
  }),
}));

export const invitationRelations = relations(invitation, ({ one }) => ({
  organization: one(organization, {
    fields: [invitation.organizationId],
    references: [organization.id],
  }),
  inviter: one(user, {
    fields: [invitation.inviterId],
    references: [user.id],
  }),
}));

