import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import {
  bearer,
  lastLoginMethod,
  openAPI,
  organization,
} from "better-auth/plugins";
import { headers } from "next/headers";
import { cache } from "react";
import { database } from "../database";
import * as schema from "../database/schema/auth";
import { env } from "../env";
import { ac, roles } from "./roles";

// TODO: Populate the hooks

export const auth = betterAuth({
  appName: "",
  database: drizzleAdapter(database, {
    schema,
    provider: "pg",
  }),
  user: {
    additionalFields: {
      phone: {
        type: "string",
        input: true,
        defaultValue: "+58",
      },
    },
  },
  trustedOrigins: [env.BETTER_AUTH_URL ?? ""],
  advanced: {
    database: {
      generateId: false,
    },
  },
  emailAndPassword: {
    enabled: true,
    resetPasswordTokenExpiresIn: 60 * 10,
    revokeSessionsOnPasswordReset: true,
    // TODO: send this as an email. Until then the link is logged so the reset
    // flow is walkable in development.
    sendResetPassword: async ({ url }) => console.log(url),
    onPasswordReset: async ({ user }) => console.log(user.email),
  },
  socialProviders: {
    google: {
      enabled: true,
      clientId: env.GOOGLE_CLIENT_ID || "",
      clientSecret: env.GOOGLE_CLIENT_SECRET || "",
      redirectURI: `${env.APP_URL}/api/auth/callback/google`,
    },
  },
  hooks: {
    after: createAuthMiddleware(async (_ctx) => {}),
  },
  plugins: [
    organization({
      ac,
      roles,
      creatorRole: "admin",
      // TODO: send this as an email. Until then the link is logged so the
      // invitation flow is walkable in development.
      sendInvitationEmail: async ({ id }) =>
        console.log(`${env.APP_URL}/accept-invitation/${id}`),
      organizationHooks: {
        afterCreateOrganization: async ({ user }) => console.log(user),
        afterAcceptInvitation: async ({ user }) => console.log(user),
      },
    }),
    lastLoginMethod(),
    bearer(),
    openAPI(),
    nextCookies(),
  ],
});

/**
 * The current session, or `null` when nobody is signed in. Memoized per
 * request, so several server components on the same page (a layout and the
 * page it wraps, say) can each ask without repeating the lookup.
 */
export const getCurrentSession = cache(
  async () => await auth.api.getSession({ headers: await headers() }),
);

export type BetterSession = typeof auth.$Infer.Session;
export type BetterUser = typeof auth.$Infer.Session.user;
export type BetterOrganization = typeof auth.$Infer.Organization;
