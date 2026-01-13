// Dotenv configuration
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import { initTRPC } from "@trpc/server";
import { createExpressMiddleware } from "@trpc/server/adapters/express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: "http://localhost:5173" }));

const t = initTRPC.create();

const appRouter = t.router({
  sayHi: t.procedure.query(() => {
    return "Hello, trpc!";
  }),
  answer: t.procedure
    .input((v) => {
      if (typeof v === "string") {
        return v;
      }
    })
    .mutation((req) => {
      console.log("Client Says:", req.input);
      return true;
    }),
});

export type AppRouter = typeof appRouter;
app.use("/trpc", createExpressMiddleware({ router: appRouter }));

app.get("/", (_, res) => {
  res.send("Hello, World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
