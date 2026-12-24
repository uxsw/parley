// Runs the MCP server and the search page's answers on this computer: npm run api
// Online, Vercel does this job (api/). To get written answers, put ANTHROPIC_API_KEY and ASK_PASSWORD
// in .env.local; without them, the search page shows sources only.

import { createServer } from 'node:http';
import { respond } from '../mcp/node.js';

const port = Number(process.env.PORT ?? 3333);
const origin = `http://localhost:${port}`;

createServer(async (req, res) => {
  if (!(await respond(req, res, origin)))
    res.writeHead(404).end('Not found. Try /mcp or /api/ask.\n');
}).listen(port, 'localhost', () =>
  console.log(`MCP server: ${origin}/mcp\nSearch answers: ${origin}/api/ask (POST)`),
);
