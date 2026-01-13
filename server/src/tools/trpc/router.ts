import { productsRouter } from "@/features/products/products.router";
import { router } from "@/tools/trpc/t";

export const appRouter = router({
  products: productsRouter,
});
