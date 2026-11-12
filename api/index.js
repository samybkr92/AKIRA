// Vercel function: every /api/* request is rewritten here (see vercel.json) and handled by server/api.js.
import { handle } from '../server/api.js';

export const GET = (request) => handle(request);
export const POST = (request) => handle(request);
export const PUT = (request) => handle(request);
export const PATCH = (request) => handle(request);
export const DELETE = (request) => handle(request);
export const OPTIONS = (request) => handle(request);
