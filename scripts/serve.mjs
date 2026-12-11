import path from 'node:path';
import { root } from './build.mjs';

const server = Bun.serve({
  hostname: '127.0.0.1',
  port: Number(process.env.PORT || 3000),
  async fetch(request) {
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url).pathname); }
    catch { return new Response('Bad path', { status: 400 }); }
    pathname = pathname.replace(/^\/Buklat(?=\/|$)/, '') || '/';
    const target = path.resolve(root, 'dist', '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    const relative = path.relative(path.join(root, 'dist'), target);
    if (relative.startsWith('..') || path.isAbsolute(relative)) return new Response('Forbidden', { status: 403 });
    const file = Bun.file(target);
    if (!await file.exists()) return new Response('Not found', { status: 404 });
    return new Response(file);
  },
});
console.log(`Buklat local preview: ${server.url}`);
