#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const dist = path.join(root, 'dist');

function collectHtml(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectHtml(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

let htmlFiles = [];
try {
  htmlFiles = collectHtml(dist);
} catch {
  console.error('[search] dist/ not found. Run "astro build" first.');
  process.exit(1);
}

// Pagefind only indexes pages that contain a data-pagefind-body element when at
// least one exists in the site. With no published posts or challenges there is
// nothing to index, and Pagefind would otherwise fall back to indexing every
// page, so skip it and leave the search UI to show its empty notice.
const indexable = htmlFiles.some((file) => readFileSync(file, 'utf8').includes('data-pagefind-body'));
const statusFile = path.join(dist, 'search-index.json');

// The client reads this manifest before importing Pagefind so that an empty
// site never requests a missing module and logs a 404 in the console.
function writeStatus(available) {
  writeFileSync(statusFile, JSON.stringify({ available }) + '\n');
}

if (!indexable) {
  rmSync(path.join(dist, 'pagefind'), { recursive: true, force: true });
  writeStatus(false);
  console.log('[search] No published posts or challenges yet; skipped the Pagefind index.');
  process.exit(0);
}

const result = spawnSync('pagefind', ['--site', 'dist'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if (result.status !== 0) {
  rmSync(path.join(dist, 'pagefind'), { recursive: true, force: true });
  writeStatus(false);
  process.exit(result.status ?? 1);
}

writeStatus(true);
process.exit(0);
