import { createServer } from 'node:http';

export const greet = (name) => `Hello, ${name || 'world'}`;

export const app = createServer((req, res) => {
  const { pathname, searchParams } = new URL(req.url, 'http://localhost');
  if (pathname === '/health') return res.end('ok\n');
  if (pathname === '/') return res.end(`${greet(searchParams.get('name'))}\n`);
  res.writeHead(404).end();
});
