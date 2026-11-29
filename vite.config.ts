import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, loadEnv } from "vite";
import inquiryApp from "./server/inquiry-app";

const project = import.meta.dirname;

export default defineConfig(({ mode }) => {
  if (mode === "development") {
    const env = loadEnv(mode, project, ["SMTP_", "MAIL_"]);
    for (const [key, value] of Object.entries(env)) process.env[key] ??= value;
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "inquiry-endpoint",
        configureServer(server) {
          server.middlewares.use(inquiryApp);
        },
      },
    ],
    resolve: {
      alias: {
        "@": path.join(project, "client/src"),
        "@shared": path.join(project, "shared"),
      },
    },
    envDir: project,
    root: path.join(project, "client"),
    build: {
      outDir: path.join(project, "dist/public"),
      emptyOutDir: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (
              id.includes("node_modules") &&
              /[\\/](react|react-dom|scheduler)[\\/]/.test(id)
            )
              return "react";
            if (id.includes("node_modules") && /[\\/]zod[\\/]/.test(id))
              return "validation";
          },
        },
      },
    },
    server: { host: "127.0.0.1", port: 3000 },
  };
});
