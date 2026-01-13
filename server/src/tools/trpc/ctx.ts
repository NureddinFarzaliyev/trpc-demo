import { CreateExpressContextOptions } from "@trpc/server/dist/adapters/express.cjs";

export const createContext = ({ req, res }: CreateExpressContextOptions) => {
  // this context object will be accessible as req.ctx in anywhere in the app.
  return {
    url: req.url,
    method: req.method,
    isAdmin: false, // example
  };
};
