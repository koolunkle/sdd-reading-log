import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { createBookStore } from './books.js';
import { renderPage } from './page.js';

const MAX_BODY = 10_000;

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > MAX_BODY) reject(new Error('too large'));
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function send(res, status, body, type = 'text/html; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type }).end(body);
}

export function createApp(store) {
  return createServer(async (req, res) => {
    const { pathname } = new URL(req.url, 'http://localhost');

    if (req.method === 'GET' && pathname === '/') return send(res, 200, renderPage(store.list()));

    if (req.method === 'POST' && pathname === '/books') {
      let body;
      try {
        body = await readBody(req);
      } catch {
        res.setHeader('Connection', 'close');
        return send(res, 413, renderPage(store.list(), { errors: ['요청이 너무 큽니다.'] }));
      }
      const input = Object.fromEntries(new URLSearchParams(body));
      const result = store.add(input);
      if (result.errors) return send(res, 400, renderPage(store.list(), { errors: result.errors, input }));
      res.writeHead(303, { Location: '/' }).end();
      return;
    }

    send(res, 404, 'Not Found', 'text/plain; charset=utf-8');
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 3000;
  createApp(createBookStore('data/books.json')).listen(port, () => console.log(`http://localhost:${port}`));
}
