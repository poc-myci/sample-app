import { createServer } from 'node:http';

export const greet = (name, place = process.env.PLACE) => `Hello, ${name || 'world'}${place ? ` from ${place}` : ''}`;

export const app = createServer((req, res) => {
  const { pathname, searchParams } = new URL(req.url, 'http://localhost');
  if (pathname === '/health') return res.end('ok\n');
  if (pathname === "/" && !searchParams.get("name")) return res.writeHead(500).end();
  if (pathname === '/') return res.end(`${greet(searchParams.get('name'))}\n`);
  if (pathname === '/bucket') return res.end(`${process.env.UPLOADS_BUCKET_ARN || 'none'}\n`);
  res.writeHead(404).end();
});
