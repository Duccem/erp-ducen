import type { NextRequest } from "next/server";
import { auth } from "../auth/server";

export async function createContext(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: req.headers,
  });
  return {
    auth: null,
    session,
    // Kept on the context so middleware can call back into better-auth (for
    // example to resolve the active organization) without the request object.
    headers: req.headers,
  };
}
export type Context = Awaited<ReturnType<typeof createContext>>;
