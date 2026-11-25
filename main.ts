// makefun-x-reposts-02 entry (Node 22, standard library only).
//
// The entry is the posts themselves: posts of our own on X, each one a quote
// of, or a direct reply to, a different one of make.fun's newest posts on
// x.com/makefunai, all from the one public account @bsvbox. POSTS.json names
// them, and the house reads their reposts, quotes and likes from X.
//
// All this program has to do is hand POSTS.json to the grader: it copies the
// file from the repository root to the output directory the grader reads.
// No network, no wall clock, no files outside the repository, and the two
// runs of an entry write the same bytes.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

let raw: string;
try {
  raw = readFileSync(source, 'utf8');
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !('posts' in parsed) ||
  !Array.isArray((parsed as { posts: unknown }).posts)
) {
  console.error('POSTS.json must hold an object shaped {"posts": [...]}.');
  process.exit(1);
}

const posts = (parsed as { posts: unknown }).posts;

// The gate refuses a list of more than 15 posts, and only reads real X
// status addresses, so fail loudly here instead of shipping a bad list.
if (posts.length > 15) {
  console.error(`POSTS.json names ${posts.length} posts; the bounty allows at most 15.`);
  process.exit(1);
}

const STATUS_URL = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
for (const entry of posts) {
  if (typeof entry !== 'string' || !STATUS_URL.test(entry)) {
    console.error(`POSTS.json holds an entry that is not an X status address: ${String(entry)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
