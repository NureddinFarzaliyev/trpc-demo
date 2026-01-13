import { middleware, publicProcedure } from "@/trpc/t";
import { TRPCError } from "@trpc/server";

export const isAdminMiddleware = middleware(({ ctx, next }) => {
  if (!ctx.isAdmin) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  } else {
    return next({ ctx: { user: { id: 1 } } });
  }
});

export const adminProcedure = publicProcedure.use(isAdminMiddleware);
