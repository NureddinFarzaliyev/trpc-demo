import {
  createProduct,
  getAllProducts,
} from "@/features/products/products.service";
import { publicProcedure, router } from "@/tools/trpc/t";
import z from "zod";

export const productsRouter = router({
  get: publicProcedure.query(getAllProducts),
  create: publicProcedure
    .input(z.string())
    .output(z.string())
    .mutation((req) => {
      return createProduct(req.input);
    }),
});
