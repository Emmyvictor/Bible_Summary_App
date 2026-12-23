import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import handler from "./api/summary.js";

const localApi = {
  name: "local-api",
  configureServer(server) {
    server.middlewares.use("/api/summary", async (req, res) => {
      req.query = Object.fromEntries(
        new URL(req.url, "http://localhost").searchParams,
      );
      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (data) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
      };
      await handler(req, res);
    });
  },
};

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
  return { plugins: [react(), tailwindcss(), localApi] };
});
