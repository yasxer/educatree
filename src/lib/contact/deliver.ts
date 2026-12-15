import 'server-only';
import fr from '@/i18n/dictionaries/fr';
import type { SignupRequest } from './schema';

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
        to: [CONTACT_TO || 'educa.tree@gmail.com'],
        reply_to: req.email || undefined,
        subject: `Nouvelle inscription : ${req.firstName} ${req.lastName} (${req.campus || 'campus ?'})`,
        text: formatEmail(req),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok;
  }

  if (CONTACT_WEBHOOK_URL) {
    const res = await fetch(CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...req, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok;
  }

  if (process.env.NODE_ENV !== 'production') {
    console.info('[contact] no delivery configured, request logged only:\n' + formatEmail(req));
    return true;
  }
  console.error('[contact] no delivery configured: set RESEND_API_KEY or CONTACT_WEBHOOK_URL');
  return false;
}

function formatEmail(r: SignupRequest) {
  const rows: [string, string][] = [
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
  return rows.filter(([, v]) => v).map(([k, v]) => `${k} : ${v}`).join('\n');
}
