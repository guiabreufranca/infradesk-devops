import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve(import.meta.dirname, '..', 'dist');
for (const file of ['index.html', 'app.js', 'incidents.js', 'styles.css']) {
  await access(resolve(dist, file));
}
const html = await readFile(resolve(dist, 'index.html'), 'utf8');
if (!html.includes('<title>InfraDesk') || !html.includes('src="/app.js"') || !html.includes('href="/styles.css"')) {
  throw new Error('Build inválido: HTML ou referências de arquivos ausentes.');
}
console.log('Artefato dist/ validado: HTML, CSS e JavaScript.');
