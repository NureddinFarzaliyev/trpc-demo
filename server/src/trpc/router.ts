import { productsRouter } from "@/features/products/products.router";
import { router } from "@/trpc/t";

export const appRouter = router({
  products: productsRouter,
});
