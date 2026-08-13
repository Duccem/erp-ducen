import { ORPCError, os } from "@orpc/server";
import { type EvlogOrpcContext, evlog } from "evlog/orpc";
import { auth } from "../auth/server";
import type { Context } from "./context";

/** What every procedure in this API starts from: the request context plus logging. */
export type ApiContext = Context & EvlogOrpcContext;

export const o = os.$context<ApiContext>();
export const publicProcedure = o.use(evlog());
const requireAuth = o.middleware(async ({ context, next }) => {
  if (!context.session?.user) {
    throw new ORPCError("UNAUTHORIZED");
  }
  return next({
    context: {
      session: context.session,
    },
  });
});
export const protectedProcedure = publicProcedure.use(requireAuth);

export const requireOrganization = o.middleware(async ({ context, next }) => {
  const session = context.session;

  if (!session?.user) {
    throw new ORPCError("UNAUTHORIZED");
  }

  // A session that has never switched organizations has no active one yet;
  // fall back to the membership the dashboard would have picked.
  let organizationId = session.session.activeOrganizationId ?? null;

  if (!organizationId) {
    const organizations = await auth.api.listOrganizations({
      headers: context.headers,
    });
    organizationId = organizations[0]?.id ?? null;
  }

  if (!organizationId) {
    throw new ORPCError("FORBIDDEN", {
      message: "You need to belong to an organization first.",
    });
  }

  return next({
    context: {
      actor: { organizationId, userId: session.user.id },
    },
  });
});
