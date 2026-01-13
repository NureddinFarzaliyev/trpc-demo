import { productsRouter } from "@/features/products/products.router";
import { t } from "@/tools/trpc/t";

export const appRouter = t.router({
  products: productsRouter,
});
