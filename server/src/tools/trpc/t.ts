import { createContext } from "@/tools/trpc/ctx";
import { initTRPC } from "@trpc/server";

export const t = initTRPC
  .context<Awaited<ReturnType<typeof createContext>>>()
  .create();

export const router = t.router;
export const publicProcedure = t.procedure;
