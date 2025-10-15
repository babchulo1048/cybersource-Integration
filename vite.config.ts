import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import basicSsl from "@vitejs/plugin-basic-ssl"; // 👈 Import the plugin

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), basicSsl()], // 👈 Use the plugin
  server: {
    // Run on HTTPS
    https: true,
    // Important: Update this to match the port in your JWT targetOrigins (e.g., 5173)
    port: 5173,
  },
});
