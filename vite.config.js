import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { handlePaymobApiRequest } from "./server/paymobService.js";

function paymobDevPlugin() {
  return {
    name: "paymob-dev-api",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.startsWith("/api/paymob")) {
          handlePaymobApiRequest(req, res);
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), paymobDevPlugin()],
});