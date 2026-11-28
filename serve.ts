import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./game/', import.meta.url));
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const requested = resolve(root, `.${pathname}`);
    if (requested !== root.slice(0, -1) && !requested.startsWith(root)) {
      response.writeHead(403).end('Forbidden');
      return;
    }
    const path = requested === root.slice(0, -1) || requested.endsWith(sep) ? resolve(requested, 'index.html') : requested;
    const body = await readFile(path);
    response.writeHead(200, { 'content-type': mime[extname(path)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    response.end(body);
  } catch {
    response.writeHead(404).end('Not found');
  }
});

server.listen(8080, '127.0.0.1', () => console.log('The Great Gobble Getaway: http://127.0.0.1:8080'));
