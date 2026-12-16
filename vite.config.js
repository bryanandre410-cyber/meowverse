import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Forward API and uploaded-image requests to the local Express server.
    proxy: {
      "/api": "http://localhost:4173",
      "/uploads": "http://localhost:4173"
    }
  }
});
