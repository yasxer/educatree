'use server';

import { deliverSignup } from './deliver';
import { parseSignup, type ContactState } from './schema';

/** Server action behind the sign-up form. */
export async function submitSignup(_prev: ContactState, data: FormData): Promise<ContactState> {
  // honeypot: real people never fill the hidden "website" field
  if (String(data.get('website') ?? '')) return { status: 'success', name: '' };

  const { request, errors } = parseSignup(data);
  if (errors.length) return { status: 'invalid', errors };

  try {
    const ok = await deliverSignup(request);
    return ok ? { status: 'success', name: request.firstName } : { status: 'error' };
  } catch (err) {
    console.error('[contact] delivery failed', err);
    return { status: 'error' };
  }
}
