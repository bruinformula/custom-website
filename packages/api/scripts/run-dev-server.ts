import { createExpressMiddleware } from "@trpc/server/adapters/express";
import cors from "cors";
import express from "express";

import { rootRouter } from "../src/procedures/root-router";

const app = express();
const port = 8080;

// Enable CORS for the UI
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

// Create tRPC express middleware
const trpcMiddleware = createExpressMiddleware({
  router: rootRouter,
  createContext: () => ({}),
});

// Mount tRPC router at /api
app.use("/api", trpcMiddleware);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
});
