import type { ServerResponse } from 'node:http';
import { HttpError } from '../errors/HttpError';
import { sendJson } from '../lib/http';

export const handleError = (res: ServerResponse, err: unknown) => {
  if (res.headersSent) {
    console.error('API error after headers were sent:', err);
    return;
  }

  if (err instanceof HttpError) {
    sendJson(res, err.statusCode, { error: err.message });
    return;
  }

  console.error('Unhandled API error:', err);
  sendJson(res, 500, { error: 'Internal server error' });
};
