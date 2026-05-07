import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy /api requests to the Express backend during development
    // so we don't have to deal with CORS or hardcoded URLs.
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
