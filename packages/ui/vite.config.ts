import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import { defineConfig, type ProxyOptions } from "vite";

const apiProxy: ProxyOptions = {
  target: "http://localhost:8080",
  changeOrigin: true,
  secure: false,
};

export default defineConfig({
  build: { emptyOutDir: true, outDir: "../../build/ui" },
  plugins: [react(), tailwindcss()],
  server: {
    open: true,
    port: 3000,
    proxy: {
      "/sso": apiProxy,
      "/api": apiProxy,
    },
  },
});
