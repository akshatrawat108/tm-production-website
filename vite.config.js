import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rolldownOptions: {
      onwarn(warning, defaultHandler) {
        const moduleId = warning.id?.replace(/\\/g, "/");

        if (
          warning.code === "MODULE_LEVEL_DIRECTIVE" &&
          (moduleId?.includes("/node_modules/lucide-react/dist/esm/") ||
            moduleId?.includes("/node_modules/@vercel/analytics/dist/react/"))
        ) {
          return;
        }

        defaultHandler(warning);
      },
    },
  },
});
