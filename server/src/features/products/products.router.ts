import { getAllProducts } from "@/features/products/products.service";
import { t } from "@/tools/trpc/t";

export const productsRouter = t.router({
  getAllProducts: t.procedure.query(() => getAllProducts()),
});
