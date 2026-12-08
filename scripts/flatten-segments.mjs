/**
 * Post-build: Next 16's static export writes segment-prefetch payloads as
 *   <route>/__next.<segment>/__PAGE__.txt
 * but the client router requests the dot-joined path
 *   <route>/__next.<segment>.__PAGE__.txt
 * Static hosts (Cloudflare Pages) can't rewrite that, so we write a
 * dot-joined copy next to each nested file. Safe to delete this step once
 * Next's export and client agree on one naming scheme.
 */
import { readdir, copyFile, stat } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));
let copied = 0;

async function walk(dir) {
  for (const name of await readdir(dir)) {
    const full = join(dir, name);
    if (!(await stat(full)).isDirectory()) continue;
    if (name === "_next") continue;
    if (name.startsWith("__next.")) await flatten(full, dir, name);
    else await walk(full);
  }
}

async function flatten(segDir, parent, segName) {
  const stack = [segDir];
  while (stack.length) {
    const d = stack.pop();
    for (const name of await readdir(d)) {
      const full = join(d, name);
      if ((await stat(full)).isDirectory()) stack.push(full);
      else {
        const rel = relative(segDir, full).split(sep).join(".");
        await copyFile(full, join(parent, `${segName}.${rel}`));
        copied++;
      }
    }
  }
}

await walk(OUT);
console.log(`flatten-segments: wrote ${copied} dot-joined prefetch files`);
