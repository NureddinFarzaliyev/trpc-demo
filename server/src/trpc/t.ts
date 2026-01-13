import { createContext } from "@/trpc/ctx";
import { initTRPC } from "@trpc/server";

export const t = initTRPC
  .context<Awaited<ReturnType<typeof createContext>>>()
  .create();

export const router = t.router;
export const middleware = t.middleware;

export const publicProcedure = t.procedure;
