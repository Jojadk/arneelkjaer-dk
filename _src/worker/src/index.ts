/** Indgang for Cloudflare Worker. Logikken ligger i handler.ts, så den kan testes uden Cloudflare. */
import { EmailMessage } from 'cloudflare:email';
import { handle, type Env } from './handler';

export default {
  fetch(req: Request, env: Env): Promise<Response> {
    return handle(req, env, {
      makeMessage: (from, to, raw) => new EmailMessage(from, to, raw),
      fetch: (input, init) => fetch(input, init),
      now: () => Date.now(),
    });
  },
};
