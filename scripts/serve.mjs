import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

const base = resolve(import.meta.dirname, '..', process.argv.includes('--dist') ? 'dist' : '.');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
const port = Number(process.env.PORT || 4173);
const files = new Set(['/index.html', '/styles.css', '/app.js', '/incidents.js']);

createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url, `http://localhost:${port}`).pathname;
    const target = pathname === '/' ? '/index.html' : pathname;
    if (!files.has(target)) { res.writeHead(404); res.end('Not Found'); return; }
    const file = resolve(base, `.${target}`);
    if (!file.startsWith(base + sep)) { res.writeHead(403); res.end('Forbidden'); return; }
    if (!(await stat(file)).isFile()) throw new Error('Arquivo inválido');
    res.writeHead(200, { 'Content-Type': types[extname(file)], 'X-Content-Type-Options': 'nosniff' });
    res.end(await readFile(file));
  } catch { res.writeHead(404); res.end('Not Found'); }
}).listen(port, '127.0.0.1', () => console.log(`InfraDesk disponível em http://localhost:${port}`));
