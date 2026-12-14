// Runs the MCP server on this computer, to try it before it's published: npm run mcp
// Online, Vercel does this job (api/mcp.js).

import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { handleRequest } from '../mcp/server.js';

const port = Number(process.env.PORT ?? 3333);

createServer(async (req, res) => {
  if (req.url !== '/mcp') return res.writeHead(404).end('Not found. The server is at /mcp.\n');
  const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
  const response = await handleRequest(
    new Request(`http://localhost:${port}${req.url}`, {
      method: req.method,
      headers: req.headers,
      ...(hasBody && { body: Readable.toWeb(req), duplex: 'half' }),
    }),
  );
  res.writeHead(response.status, Object.fromEntries(response.headers));
  if (response.body) Readable.fromWeb(response.body).pipe(res);
  else res.end();
}).listen(port, 'localhost', () => console.log(`Parley MCP server: http://localhost:${port}/mcp`));
