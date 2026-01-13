import { createTRPCProxyClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "../../server/src/index.ts";

const client = createTRPCProxyClient<AppRouter>({
  links: [
    httpBatchLink({
      url: "http://localhost:3000/trpc",
    }),
  ],
});

async function main() {
  const products = await client.products.get.query();
  console.log(products);

  const newProduct = await client.products.create.mutate("Product 1");
  console.log(newProduct);
}

main();
