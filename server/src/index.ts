import express from "express";
import cors from "cors";

import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { appRouter } from "@/tools/trpc/router";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: "http://localhost:5173" }));

export type AppRouter = typeof appRouter;
app.use("/trpc", createExpressMiddleware({ router: appRouter }));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
