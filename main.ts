// Entry runner for the Boost X daily bounty.
//
// The actual entry is the set of X posts listed in POSTS.json next to this
// file. This program's only job is to hand that list to the grader: it reads
// POSTS.json, checks the shape, and copies it into the output directory the
// harness points at with MAKEFUN_OUTPUT_DIR (falling back to ./out).

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifestPath = join(here, "POSTS.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

// Parse the manifest and pull out the post URLs. Fail loudly on anything
// that is not a list of distinct X status links, so a malformed entry is
// caught here instead of at grading time.
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const posts: unknown = manifest.posts;
if (!Array.isArray(posts) || posts.length === 0) {
  throw new Error("POSTS.json must contain a non-empty \"posts\" array");
}
const statusLink = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const url of posts) {
  if (typeof url !== "string" || !statusLink.test(url)) {
    throw new Error(`not an X status URL: ${JSON.stringify(url)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json lists the same post more than once");
}

// Make sure the destination exists, then drop a copy of the manifest there.
mkdirSync(outputDir, { recursive: true });
copyFileSync(manifestPath, join(outputDir, "POSTS.json"));

console.log(`Boost X entry: ${posts.length} post(s) copied to ${outputDir}`);
for (const url of posts) {
  console.log(`  - ${url}`);
}
