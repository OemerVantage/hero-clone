// Packages the v2 build (dist-v2) as Vercel Build Output, so Vercel can build the v2 site
// straight from Git: index.v2.html becomes index.html and every path falls back to it.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist-v2");
const output = path.join(root, ".vercel", "output");
const staticDir = path.join(output, "static");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
fs.cpSync(dist, staticDir, { recursive: true });
fs.renameSync(path.join(staticDir, "index.v2.html"), path.join(staticDir, "index.html"));
fs.writeFileSync(
  path.join(output, "config.json"),
  JSON.stringify({ version: 3, routes: [{ handle: "filesystem" }, { src: "/(.*)", dest: "/index.html" }] }, null, 2) + "\n",
);
