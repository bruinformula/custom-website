import { Button, SpaceBetween } from "@cloudscape-design/components";
import { type FunctionComponent } from "react";
import { Link, Outlet, useNavigate } from "react-router";

import { ROUTE_PATHS } from "../routes";

export const MainLayout: FunctionComponent = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-black bg-white">
        <div className="relative">
          {/* Logo positioned absolutely to the left */}
          <Link to={ROUTE_PATHS.HOME} className="absolute top-1/2 left-6 -translate-y-1/2">
            <img src="/logo-square.png" alt="WireSense Logo" className="h-16 w-16" />
          </Link>

          {/* Main navigation container - maintains minimum height */}
          <div className="container mx-auto px-6">
            <div className="flex min-h-[76px] items-end justify-center py-5">
              {/* All navigation elements in one flex container with consistent spacing */}
              <div className="flex items-end gap-8">
                {/* Logo-text: hidden on screens smaller than 2xl (1536px) */}
                <img src="/logo-text.png" alt="WireSense" className="hidden h-12 w-auto 2xl:block" />

                {/* Navigation links: hidden on screens smaller than md (768px) */}
                <Link
                  to={ROUTE_PATHS.FEATURES}
                  className="hidden text-xl font-bold text-gray-700 transition-colors hover:text-gray-900 md:block"
                >
                  Features
                </Link>
                <Link
                  to={ROUTE_PATHS.SOLUTIONS}
                  className="hidden text-xl font-bold text-gray-700 transition-colors hover:text-gray-900 md:block"
                >
                  Solutions
                </Link>
                <Link
                  to={ROUTE_PATHS.PRICING}
                  className="hidden text-xl font-bold text-gray-700 transition-colors hover:text-gray-900 md:block"
                >
                  Pricing
                </Link>

                {/* Double spacing before buttons */}
                <div className="ml-8">
                  <SpaceBetween direction="horizontal" size="m">
                    <Button
                      variant="primary"
                      onClick={() => {
                        void navigate("/get-started");
                      }}
                    >
                      <span className="px-2 py-1 text-lg">Get it free</span>
                    </Button>
                    <div className="h-10 w-px self-center bg-gray-300"></div>
                    <Button
                      variant="link"
                      onClick={() => {
                        void navigate("/signin");
                      }}
                    >
                      <span className="text-lg">Sign in</span>
                    </Button>
                  </SpaceBetween>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main>
        <Outlet />
      </main>
    </div>
  );
};
