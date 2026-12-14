// The Vercel function behind /mcp (vercel.json maps the address). Everything it does is in mcp/.
import { handleRequest } from '../mcp/server.js';

export default { fetch: handleRequest };
