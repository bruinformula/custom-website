import { z } from "zod";

import { createRouter, publicProcedure } from "../helpers/trpc";

export const rootRouter = createRouter({
  health: publicProcedure.query(() => ({
    status: "ok",
    timestamp: new Date().toISOString(),
  })),
  greeting: publicProcedure.input(z.object({ name: z.string() })).query(({ input }) => ({
    message: `Hello, ${input.name}!`,
  })),
});
