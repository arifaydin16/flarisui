import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "flaris-ui/styles.css": path.resolve(
        import.meta.dirname,
        "../../packages/flaris-ui/src/styles/index.css"
      ),
      "flaris-ui/tokens.css": path.resolve(
        import.meta.dirname,
        "../../packages/flaris-ui/src/styles/tokens.css"
      ),
      "flaris-ui/tokens": path.resolve(
        import.meta.dirname,
        "../../packages/flaris-ui/src/tokens/index.ts"
      ),
      "flaris-ui": path.resolve(
        import.meta.dirname,
        "../../packages/flaris-ui/src/index.ts"
      ),
    },
  },
});
