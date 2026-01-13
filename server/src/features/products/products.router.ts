import {
  createProduct,
  deleteProduct,
  getAllProducts,
} from "@/features/products/products.service";
import { adminProcedure } from "@/middlewares/isAdmin.middleware";
import { publicProcedure, router } from "@/trpc/t";
import z from "zod";

export const productsRouter = router({
  get: publicProcedure.query(getAllProducts),
  create: publicProcedure
    .input(z.string())
    .output(z.string())
    .mutation((req) => createProduct(req.input)),
  delete: adminProcedure
    .input(z.string())
    .mutation((req) => deleteProduct(req.input, req.ctx.user.id)),
});
