import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { render, renderResume, renderConnect } from "../.prerender/entry-server.js";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, "..");
const outputPath = path.join(projectRoot, "dist", "index.html");
const resumeOutputPath = path.join(projectRoot, "dist", "resume", "index.html");
const connectOutputPath = path.join(projectRoot, "dist", "connect", "index.html");
const html = await readFile(outputPath, "utf8");
const resumeHtml = await readFile(resumeOutputPath, "utf8");
const connectHtml = await readFile(connectOutputPath, "utf8");
const appHtml = render();
const resumeAppHtml = renderResume();
const connectAppHtml = renderConnect();
const rootMarker = '<div id="root"></div>';

if (!html.includes(rootMarker) || !resumeHtml.includes(rootMarker) || !connectHtml.includes(rootMarker)) {
  throw new Error("Could not find an application root marker while prerendering.");
}

await Promise.all([
  writeFile(outputPath, html.replace(rootMarker, `<div id="root">${appHtml}</div>`)),
  writeFile(resumeOutputPath, resumeHtml.replace(rootMarker, `<div id="root">${resumeAppHtml}</div>`)),
  writeFile(connectOutputPath, connectHtml.replace(rootMarker, `<div id="root">${connectAppHtml}</div>`)),
]);
