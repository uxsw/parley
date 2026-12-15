import type { IncomingMessage, ServerResponse } from 'node:http';

/** Answers the request if it's for /mcp or /api/ask, and says whether it did. */
export function respond(
  req: IncomingMessage,
  res: ServerResponse,
  origin: string,
): Promise<boolean>;
