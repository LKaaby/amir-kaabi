#!/usr/bin/env node
// Static preview server for dist/ that applies the headers from vercel.json, so
// the production Content Security Policy and cache rules can be checked locally.
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import process from 'node:process';

const root = path.join(process.cwd(), 'dist');
const configPath = path.join(process.cwd(), 'vercel.json');
const port = Number(process.env.PORT ?? 4322);
const host = process.env.HOST ?? '127.0.0.1';

if (!existsSync(root)) {
  console.error('dist/ not found. Run "npm run build" first.');
  process.exit(1);
}

const config = JSON.parse(readFileSync(configPath, 'utf8'));

function matcherFor(source) {
  const wildcard = /^(.*)\/\(\.\*\)$/.exec(source);
  if (wildcard) {
    const prefix = wildcard[1];
    if (prefix === '') return () => true;
    return (pathname) => pathname === prefix || pathname.startsWith(`${prefix}/`);
  }
  return (pathname) => pathname === source;
}

const rules = (config.headers ?? []).map((rule) => ({
  matches: matcherFor(rule.source),
  headers: rule.headers ?? [],
}));

function headersFor(pathname) {
  const merged = new Map();
  for (const rule of rules) {
    if (!rule.matches(pathname)) continue;
    for (const { key, value } of rule.headers) merged.set(key, value);
  }
  return merged;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
  '.wasm': 'application/wasm',
  '.pagefind': 'application/wasm',
};

function resolveFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes('\0')) return null;
  const target = path.normalize(path.join(root, decoded));
  if (target !== root && !target.startsWith(root + path.sep)) return null;
  if (existsSync(target) && statSync(target).isDirectory()) {
    const index = path.join(target, 'index.html');
    return existsSync(index) ? index : null;
  }
  if (existsSync(target) && statSync(target).isFile()) return target;
  return null;
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
  const pathname = url.pathname;

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let file = resolveFile(pathname);
  let status = 200;

  // Match Vercel's trailingSlash: true behaviour for directory requests.
  if (file && !pathname.endsWith('/') && !path.extname(pathname)) {
    res.writeHead(308, { Location: `${pathname}/` });
    res.end();
    return;
  }

  if (!file) {
    const fallback = path.join(root, '404.html');
    if (pathname.endsWith('/') && existsSync(fallback)) {
      file = fallback;
      status = 404;
    } else if (!path.extname(pathname) && existsSync(fallback)) {
      file = fallback;
      status = 404;
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
  }

  const headers = headersFor(pathname);
  const contentType = MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream';
  headers.set('Content-Type', contentType);
  headers.set('Content-Length', String(statSync(file).size));

  res.writeHead(status, Object.fromEntries(headers));
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  createReadStream(file).pipe(res);
});

server.listen(port, host, () => {
  console.log(`Preview with vercel.json headers: http://localhost:${port}/`);
});
