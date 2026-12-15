// The Vercel function behind the search page's answers. Everything it does is in mcp/ask.js.
import { handleAsk } from '../mcp/ask.js';

export default { fetch: handleAsk };
