'use client';

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from 'react';
import { Icon } from '@/components/ui/Icons';
import { CAMPUSES, LEVEL_CODES, SITE } from '@/content/site';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { submitSignup } from '@/lib/contact/actions';
import {
  COURSE_OPTIONS, HOUR_OPTIONS, LANGUAGE_OPTIONS, SOURCE_OPTIONS,
  parseSignup, type ContactState, type FieldError,
} from '@/lib/contact/schema';
import { cx, telHref } from '@/lib/utils';
import styles from './ContactForm.module.css';

type Props = { t: Dictionary['form']; locale: Locale };

const initial: ContactState = { status: 'idle' };

/**
 * The school's sign-up form (same questions as on educatree.net).
 * Checked in the browser first, then again on the server.
 * Without JavaScript it still posts to the server action.
 */
export default function ContactForm({ t, locale }: Props) {
  const [state, formAction, pending] = useActionState(submitSignup, initial);
  const [clientErrors, setClientErrors] = useState<FieldError[] | null>(null);
  const [dismissed, setDismissed] = useState(false);

  // coming from the Sprachcafé button: say so in the message, so the school knows
  const message = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get('sujet') === 'sprachcafe';
    if (wanted && message.current && !message.current.value) message.current.value = t.messageCafe;
  }, [t.messageCafe]);

  const errors = clientErrors ?? (state.status === 'invalid' ? state.errors : []);
  const has = (f: FieldError) => errors.includes(f);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found = parseSignup(data).errors;
    setClientErrors(found);
    if (found.length) {
      e.currentTarget.querySelector<HTMLElement>(`[data-field="${found[0]}"] input`)?.focus();
      return;
    }
    setDismissed(false);
    startTransition(() => formAction(data));
  };

  // while a second request is being sent, `state` still holds the first one's success
  if (state.status === 'success' && !dismissed && !pending) {
    return (
      <div className={styles.done} role="status">
        <div className={styles.doneIcon}><Icon.check size={34} /></div>
        <h3>{state.name ? t.doneTitle.replace('{name}', state.name) : t.doneTitle.replace(/,? ?\{name\}/, '')}</h3>
        <p>{t.doneText}</p>
        <button className="btn btn--ghost" onClick={() => setDismissed(true)}>{t.again}</button>
      </div>
    );
  }

  const fieldError = (f: FieldError) =>
    has(f) ? <span className={styles.error} id={`err-${f}`}>{t.errors[f]}</span> : null;

  return (
    <form className={styles.form} action={formAction} onSubmit={onSubmit} noValidate>
      <input type="hidden" name="locale" value={locale} />
      {/* honeypot for bots */}
      <input className={styles.hp} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {state.status === 'error' && (
        <div className={styles.fail} role="alert">
          <b>{t.failTitle}</b>
          <p>{t.failText}</p>
          <div>
            <a className="btn btn--wine" href={telHref(SITE.phone)}><Icon.phone size={16} /> {SITE.phone}</a>
            <a className="btn btn--ghost" href={SITE.social.instagram} target="_blank" rel="noreferrer"><Icon.insta size={16} /> Instagram</a>
          </div>
        </div>
      )}

      <div className={styles.row}>
        <label className={cx(styles.field, has('firstName') && styles.invalid)} data-field="firstName">
          <span>{t.firstName} *</span>
          <input name="firstName" autoComplete="given-name" required aria-invalid={has('firstName')} aria-describedby={has('firstName') ? 'err-firstName' : undefined} />
          {fieldError('firstName')}
        </label>
        <label className={cx(styles.field, has('lastName') && styles.invalid)} data-field="lastName">
          <span>{t.lastName} *</span>
          <input name="lastName" autoComplete="family-name" required aria-invalid={has('lastName')} aria-describedby={has('lastName') ? 'err-lastName' : undefined} />
          {fieldError('lastName')}
        </label>
      </div>

      <div className={styles.row}>
        <label className={cx(styles.field, has('phone') && styles.invalid)} data-field="phone">
          <span>{t.phone} *</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={t.phonePh} required aria-invalid={has('phone')} aria-describedby={has('phone') ? 'err-phone' : undefined} />
          {fieldError('phone')}
        </label>
        <label className={cx(styles.field, has('email') && styles.invalid)} data-field="email">
          <span>{t.email}</span>
          <input name="email" type="email" inputMode="email" autoComplete="email" aria-invalid={has('email')} aria-describedby={has('email') ? 'err-email' : undefined} />
          {fieldError('email')}
        </label>
      </div>

      <label className={styles.field}>
        <span>{t.city}</span>
        <input name="city" autoComplete="address-level2" />
      </label>

      <fieldset className={cx(styles.group, has('languages') && styles.invalid)} data-field="languages" aria-describedby={has('languages') ? 'err-languages' : undefined}>
        <legend>{t.languages} *</legend>
        <div className={styles.chips}>
          {LANGUAGE_OPTIONS.map((l, i) => (
            <label key={l} className={styles.chip}>
              <input type="checkbox" name="languages" value={l} defaultChecked={i === 0} />
              <span>{t.languageOptions[l]}</span>
            </label>
          ))}
        </div>
        {fieldError('languages')}
      </fieldset>

      <fieldset className={styles.group}>
        <legend>{t.level}</legend>
        <div className={styles.chips}>
          {LEVEL_CODES.map((code) => (
            <label key={code} className={cx(styles.chip, styles.short)}>
              <input type="radio" name="level" value={code} />
              <span>{code}</span>
            </label>
          ))}
          <label className={styles.chip}>
            <input type="radio" name="level" value="?" defaultChecked />
            <span>{t.levelUnknown}</span>
          </label>
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend>{t.courseType}</legend>
        <div className={styles.stack}>
          {COURSE_OPTIONS.map((c) => (
            <label key={c} className={styles.chip}>
              <input type="checkbox" name="courseTypes" value={c} />
              <span>{t.courseOptions[c]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend>{t.hours}</legend>
        <div className={styles.stack}>
          {HOUR_OPTIONS.map((h) => (
            <label key={h} className={styles.chip}>
              <input type="checkbox" name="hours" value={h} />
              <span>{t.hourOptions[h]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.row}>
        <label className={styles.field}>
          <span>{t.campus}</span>
          <select name="campus" defaultValue="">
            <option value="">{t.choose}</option>
            {CAMPUSES.map((c) => <option key={c.id} value={c.name}>EducaTree {c.name}</option>)}
          </select>
        </label>
        <label className={styles.field}>
          <span>{t.source}</span>
          <select name="source" defaultValue="">
            <option value="">{t.choose}</option>
            {SOURCE_OPTIONS.map((s) => <option key={s} value={s}>{t.sourceOptions[s]}</option>)}
          </select>
        </label>
      </div>

      <label className={styles.field}>
        <span>{t.message}</span>
        <textarea ref={message} name="message" rows={4} placeholder={t.messagePh} />
      </label>

      <button className="btn btn--gold btn--lg btn--block" type="submit" disabled={pending}>
        {pending ? t.sending : t.submit} {!pending && <Icon.arrow size={20} />}
      </button>
      <p className={styles.note}>{t.note}</p>
    </form>
  );
}
