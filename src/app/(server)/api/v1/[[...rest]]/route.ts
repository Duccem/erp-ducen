import { OpenAPIHandler } from "@orpc/openapi/fetch";
import { OpenAPIReferencePlugin } from "@orpc/openapi/plugins";
import { onError } from "@orpc/server";
import { ZodToJsonSchemaConverter } from "@orpc/zod/zod4";
import { useLogger } from "evlog/next";
import type { NextRequest } from "next/server";
import { createContext } from "@/lib/api/context";
import { withEvlog } from "@/lib/log";

const apiHandler = new OpenAPIHandler(
  {},
  {
    plugins: [
      new OpenAPIReferencePlugin({
        schemaConverters: [new ZodToJsonSchemaConverter()],
      }),
    ],
    interceptors: [
      onError((error) => {
        console.error(error);
      }),
    ],
  },
);

const handleRequest = withEvlog(async (req: NextRequest) => {
  const log = useLogger();
  const apiResult = await apiHandler.handle(req, {
    prefix: "/api/v1",
    context: {
      ...(await createContext(req)),
      log,
    },
  });
  if (apiResult.response) return apiResult.response;
  return new Response("Not found", { status: 404 });
});

export const GET = handleRequest;
export const POST = handleRequest;
export const PUT = handleRequest;
export const PATCH = handleRequest;
export const DELETE = handleRequest;

