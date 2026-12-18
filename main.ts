// Boost X Daily — entry program for the make.fun bounty
// boost-x-daily-20261217-2000.
//
// The entry itself is the list of X posts in POSTS.json next to this
// file. This program's only job is to copy POSTS.json into the output
// directory so the grader can read it there. It runs on Node 22 with
// the standard library only and needs no network.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repository root from this file's own location, so the
// program works no matter which directory it is started from.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const postsPath = join(repoRoot, "POSTS.json");

// The output directory comes from the environment when the grader sets
// it; otherwise fall back to a local "out" folder for manual runs.
function outputDir(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return process.env.MAKEFUN_OUTPUT_DIR;
  }
  if (process.env.MAKEFUN_BOT_DIR) {
    return join(process.env.MAKEFUN_BOT_DIR, "output");
  }
  return join(repoRoot, "out");
}

// Read and parse POSTS.json, checking the shape the bounty expects:
// an object with a "posts" array holding between one and four strings.
function readPosts(): string[] {
  const raw = readFileSync(postsPath, "utf8");
  const data: unknown = JSON.parse(raw);
  if (typeof data !== "object" || data === null) {
    throw new Error("POSTS.json must hold a JSON object");
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error("POSTS.json posts must be an array of 1 to 4 items");
  }
  for (const post of posts) {
    if (typeof post !== "string" || post.length === 0) {
      throw new Error("every entry in POSTS.json posts must be a string");
    }
  }
  // The bounty counts each post once, so a repeated address would only
  // waste one of the four slots; refuse it here instead of silently.
  if (new Set(posts).size !== posts.length) {
    throw new Error("POSTS.json posts must not repeat an address");
  }
  return posts as string[];
}

function main(): void {
  if (!existsSync(postsPath)) {
    throw new Error(`POSTS.json not found at ${postsPath}`);
  }
  const posts = readPosts();
  const out = outputDir();
  mkdirSync(out, { recursive: true });
  // Copy the file byte for byte so the output matches the repository.
  copyFileSync(postsPath, join(out, "POSTS.json"));
  console.log(`copied POSTS.json (${posts.length} posts) to ${out}`);
}

main();
