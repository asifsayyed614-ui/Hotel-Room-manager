import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Export Vite configuration with the React plugin enabled
export default defineConfig({
  plugins: [react()],
});
