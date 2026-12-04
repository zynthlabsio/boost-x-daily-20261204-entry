// Offline checker for the boost-x entry's quote-post list.
//
// It reads POSTS.json next to this file, makes sure every entry is a
// usable X status address, then stages a copy of the list in the output
// directory for the grader. Node 22+, standard library only, no network.

import { chmodSync, copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_POSTS = 4;
const FALLBACK_OUT_DIR = "/output";
const LIST_NAME = "POSTS.json";

// An X status address once any query string or fragment is dropped:
//   https://[www.|mobile.]x.com|twitter.com/<handle>/status/<digits>
//   https://[www.|mobile.]x.com|twitter.com/i/web/status/<digits>
const STATUS_ADDRESS =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:([A-Za-z0-9_]+)\/status\/(\d+)|i\/web\/status\/(\d+))$/;

function abort(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function repoDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function readList(): unknown {
  const listPath = join(repoDir(), LIST_NAME);
  let text: string;
  try {
    text = readFileSync(listPath, "utf8");
  } catch (err) {
    abort(`cannot read ${LIST_NAME}: ${(err as Error).message}`);
  }
  try {
    return JSON.parse(text);
  } catch {
    abort(`${LIST_NAME} is not valid JSON`);
  }
}

function takePosts(data: unknown): unknown[] {
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    abort(`${LIST_NAME} must be an object like {"posts": [...]}`);
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    abort(`${LIST_NAME} must hold a "posts" array`);
  }
  if (posts.length > MAX_POSTS) {
    abort(`${LIST_NAME} lists ${posts.length} posts, more than the ${MAX_POSTS} allowed`);
  }
  return posts;
}

function dropSuffix(address: string): string {
  const cut = address.search(/[?#]/);
  return cut === -1 ? address : address.slice(0, cut);
}

function rejectPost(shown: string, why: string): never {
  console.log(`post ${shown}: invalid (${why})`);
  process.exit(1);
}

// Returns the status id of one usable entry, or stops the run on a bad one.
function checkOne(entry: unknown, seen: Set<string>): string {
  if (typeof entry !== "string") {
    rejectPost(String(entry), "not a string");
  }
  const bare = dropSuffix(entry).replace(/\/$/, "");
  const found = STATUS_ADDRESS.exec(bare);
  if (found === null) {
    rejectPost(entry, "not an X status URL");
  }
  if (seen.has(bare)) {
    rejectPost(entry, "duplicate URL");
  }
  seen.add(bare);
  return found[2] ?? found[3] ?? "";
}

function stageCopy(outDir: string): void {
  try {
    mkdirSync(outDir, { recursive: true });
    const target = join(outDir, LIST_NAME);
    copyFileSync(join(repoDir(), LIST_NAME), target);
    chmodSync(target, 0o644);
  } catch (err) {
    abort(`cannot stage ${LIST_NAME} in ${outDir}: ${(err as Error).message}`);
  }
}

function main(): void {
  const posts = takePosts(readList());
  const seen = new Set<string>();
  let good = 0;
  for (const entry of posts) {
    const id = checkOne(entry, seen);
    good += 1;
    console.log(`post ${id}: valid`);
  }
  stageCopy(process.env.MAKEFUN_OUTPUT_DIR ?? FALLBACK_OUT_DIR);
  console.log(`posts: ${posts.length} (${good} valid)`);
}

main();
