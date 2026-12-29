// Lets Node's own web server (npm run api) and Vite's (npm run site) answer with the same handlers
// Vercel runs online.

import { Readable } from 'node:stream';
import { handleAsk } from './ask.js';
import { handleRequest } from './server.js';

export const ROUTES = { '/mcp': handleRequest, '/api/ask': handleAsk };

export async function respond(req, res, origin) {
  const handler = ROUTES[req.url.split('?')[0]];
  if (!handler) return false;
  const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
  const response = await handler(
    new Request(new URL(req.url, origin), {
      method: req.method,
      headers: req.headers,
      ...(hasBody && { body: Readable.toWeb(req), duplex: 'half' }),
    }),
  );
  res.writeHead(response.status, Object.fromEntries(response.headers));
  if (response.body) {
    const body = Readable.fromWeb(response.body);
    // Without this, a visitor who leaves or presses Stop doesn't stop what is writing the body.
    res.on('close', () => body.destroy());
    body.pipe(res);
  } else res.end();
  return true;
}
