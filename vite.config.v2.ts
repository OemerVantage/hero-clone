import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

const outDir = path.resolve(__dirname, "dist-v2");

// The entry file is index.v2.html (index.html belongs to the legacy site). Static hosts expect
// index.html plus a catch-all rewrite for the client-side routes, so finish the build accordingly.
function staticHostOutput(): Plugin {
  return {
    name: "befi-static-host-output",
    apply: "build",
    closeBundle() {
      const built = path.join(outDir, "index.v2.html");
      if (fs.existsSync(built)) fs.renameSync(built, path.join(outDir, "index.html"));
      fs.writeFileSync(
        path.join(outDir, "vercel.json"),
        JSON.stringify({ rewrites: [{ source: "/(.*)", destination: "/index.html" }] }, null, 2) + "\n",
      );
    },
  };
}

export default defineConfig({
  server: {
    host: "::",
    port: 8081,
    hmr: { overlay: false },
  },
  plugins: [react(), staticHostOutput()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir,
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, "index.v2.html"),
    },
  },
});
