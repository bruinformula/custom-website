import { initTRPC } from "@trpc/server";

const trpc = initTRPC.create();

export const createRouter = trpc.router;
export const createMiddleware = trpc.middleware;
export const publicProcedure = trpc.procedure;
