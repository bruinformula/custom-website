import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type FunctionComponent, StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router";

import { trpc, createTRPCClientOptions } from "./helpers/trpc";
import { MainLayout } from "./layout/MainLayout";
import { FeaturesPage } from "./pages/FeaturesPage";
import { Homepage } from "./pages/Homepage";
import { PricingPage } from "./pages/PricingPage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { ROUTE_PATHS } from "./routes";

import "@cloudscape-design/global-styles/index.css";

import "./root.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: ROUTE_PATHS.HOME,
        element: <Homepage />,
      },
      {
        path: ROUTE_PATHS.FEATURES,
        element: <FeaturesPage />,
      },
      {
        path: ROUTE_PATHS.SOLUTIONS,
        element: <SolutionsPage />,
      },
      {
        path: ROUTE_PATHS.PRICING,
        element: <PricingPage />,
      },
    ],
  },
]);

const Root: FunctionComponent = () => {
  const [queryClient] = useState(() => new QueryClient());
  const [trpcClient] = useState(() => trpc.createClient(createTRPCClientOptions()));

  return (
    <StrictMode>
      <trpc.Provider client={trpcClient} queryClient={queryClient}>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </trpc.Provider>
    </StrictMode>
  );
};

const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(<Root />);
}
