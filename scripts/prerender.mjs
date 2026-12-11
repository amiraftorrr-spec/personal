import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distHtmlPath = path.join(rootDir, "dist", "index.html");

async function prerender() {
  const vite = await createServer({
    root: rootDir,
    logLevel: "error",
    server: {
      middlewareMode: true,
      hmr: false,
      ws: false,
    },
    appType: "custom",
  });

  try {
    const { render } = await vite.ssrLoadModule("/src/entry-prerender.jsx");
    const appHtml = render();
    const html = await fs.readFile(distHtmlPath, "utf-8");

    const rootMarker = '<div id="root"></div>';
    if (!html.includes(rootMarker)) {
      throw new Error(`Could not find ${rootMarker} in dist/index.html`);
    }

    const finalHtml = html.replace(
      rootMarker,
      `<div id="root">${appHtml}</div>`
    );

    await fs.writeFile(distHtmlPath, finalHtml, "utf-8");
    console.log(
      `✓ Pre-rendered MainSite into dist/index.html (${appHtml.length} chars)`
    );
  } finally {
    await vite.close();
  }
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
