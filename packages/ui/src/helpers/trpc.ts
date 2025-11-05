import { httpBatchLink } from "@trpc/client";
import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "@wiresense/api";

export const trpc = createTRPCReact<AppRouter>();

// Workaround for type issues - create client inline in component
export const createTRPCClientOptions = () => ({
  links: [
    httpBatchLink({
      url: "/api",
    }),
  ],
});
