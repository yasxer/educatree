import 'server-only';
import fr from '@/i18n/dictionaries/fr';
import type { SignupRequest } from './schema';

/** Inbox that receives the sign-up requests (CONTACT_TO overrides it). */
const DEFAULT_INBOX = 'educa.tree@gmail.com';

// the school reads requests in French, whatever the site language
const label = (options: Record<string, string>, values: string[]) => values.map((v) => options[v] ?? v).join(', ');

/**
 * Sends a sign-up request to the school. Configure ONE channel with
 * environment variables (see .env.example):
 * - RESEND_API_KEY (+ CONTACT_TO, CONTACT_FROM): an email via resend.com
 * - CONTACT_WEBHOOK_URL: a JSON POST to any automation (Make, Zapier, Apps Script…)
 * In development with nothing configured, the request is only logged.
 */
export async function deliverSignup(req: SignupRequest): Promise<boolean> {
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM, CONTACT_WEBHOOK_URL } = process.env;

  if (RESEND_API_KEY) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM || 'EducaTree <onboarding@resend.dev>',
        to: [CONTACT_TO || DEFAULT_INBOX],
        reply_to: req.email || undefined,
        subject: formatSubject(req),
        text: formatEmail(req),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`[contact] Resend refused the email (${res.status}):`, await res.text());
    return res.ok;
  }

  if (CONTACT_WEBHOOK_URL) {
    const res = await fetch(CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...req,
        receivedAt: new Date().toISOString(),
        subject: formatSubject(req),
        text: formatEmail(req),
        rows: formatRows(req),
      }),
      signal: AbortSignal.timeout(20_000),
    });
    // Apps Script answers 200 even when it fails: { ok: false }, or an HTML error / login page
    const body = await res.text();
    const ok = res.ok && !/^\s*<|"ok"\s*:\s*false/i.test(body);
    if (!ok) console.error(`[contact] webhook failed (${res.status}):`, body.slice(0, 300));
    return ok;
  }

  if (process.env.NODE_ENV !== 'production') {
    console.info('[contact] no delivery configured, request logged only:\n' + formatEmail(req));
    return true;
  }
  console.error('[contact] no delivery configured: set RESEND_API_KEY or CONTACT_WEBHOOK_URL');
  return false;
}

const formatSubject = (r: SignupRequest) =>
  `Nouvelle inscription : ${r.firstName} ${r.lastName} (${r.campus || 'campus ?'})`;

const formatEmail = (r: SignupRequest) =>
  formatRows(r).filter(([, v]) => v).map(([k, v]) => `${k} : ${v}`).join('\n');

/** Every answer with its French label, always in the same order (empty ones included). */
function formatRows(r: SignupRequest): [string, string][] {
  return [
    ['Prénom', r.firstName],
    ['Nom', r.lastName],
    ['Téléphone', r.phone],
    ['E-mail', r.email],
    ['Ville', r.city],
    ['Langue(s)', label(fr.form.languageOptions, r.languages)],
    ['Niveau', r.level === '?' ? fr.form.levelUnknown : r.level],
    ['Type de cours', label(fr.form.courseOptions, r.courseTypes)],
    ['Horaires', label(fr.form.hourOptions, r.hours)],
    ['Campus', r.campus],
    ['Connu via', label(fr.form.sourceOptions, r.source ? [r.source] : [])],
    ['Langue du site', r.locale],
    ['Message', r.message],
  ];
}
