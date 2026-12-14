import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import TreeCanvas from './components/TreeCanvas';
import { Icon } from './components/Icons';
import {
  BEYOND_IMGS, CAMPUS, GALLERY, INSTAGRAM, LANG_META, LEVEL_CODES, MARQUEE, NAV_IDS,
  PHONE_ALT, PHONE_MAIN, REVIEWS, SPRACHCAFE_FORM, WHY_ICONS, tel,
} from './data';
import { DICTS, LOCALES, LangContext, initialLocale, rich, useT, type Locale } from './i18n';

// Native scrolling only (no JS smooth-scroll library): smoother on old phones.
const go = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
};

function useReveals() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = document.querySelectorAll('[data-reveal]');
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Infinite CSS animations (marquee, photo strip, falling leaves…) pause while their section is off screen. */
function usePauseOffscreen() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-offscreen', !e.isIntersecting)),
      { rootMargin: '100px 0px' },
    );
    document.querySelectorAll('.hero, .sec, .foot').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ───────────────────────── language switch ───────────────────────── */

function LangSwitch({ big = false }: { big?: boolean }) {
  const { lang, setLang, t } = useT();
  const idx = LOCALES.findIndex((l) => l.id === lang);
  return (
    <div className={`lsw ${big ? 'lsw--big' : ''}`} role="radiogroup" aria-label={t.ui.language}>
      <span className="lsw__thumb" style={{ ['--i' as string]: idx }} />
      {LOCALES.map((l) => (
        <button
          key={l.id}
          role="radio"
          aria-checked={l.id === lang}
          aria-label={l.name}
          lang={l.id}
          className={l.id === lang ? 'is-on' : ''}
          onClick={() => setLang(l.id)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

/* ───────────────────────── header ───────────────────────── */

function Header() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
  }, [open]);
  const nav = (id: string) => {
    setOpen(false);
    setTimeout(() => go(id), open ? 250 : 0);
  };

  return (
    <header className={`hdr ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="hdr__in wrap">
        <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); nav('top'); }}>
          <img src="./ig/logo.jpg" alt="" width={44} height={44} />
          <span className="brand__txt">
            <b>EducaTree</b>
            <small>Language Institute</small>
          </span>
        </a>
        <nav className="hdr__nav" aria-label={t.ui.mainNav}>
          {NAV_IDS.map((id) => (
            <button key={id} onClick={() => nav(id)}>{t.nav[id]}</button>
          ))}
        </nav>
        <LangSwitch />
        <button className="btn btn--gold hdr__cta" onClick={() => nav('contact')}>
          {t.ui.signup}
        </button>
        <button className="burger" aria-label={open ? t.ui.closeMenu : t.ui.openMenu} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <div className="mmenu" inert={!open}>
        <div className="mmenu__in">
          {NAV_IDS.map((id, i) => (
            <button key={id} style={{ transitionDelay: `${0.06 + i * 0.05}s` }} onClick={() => nav(id)}>
              <span>0{i + 1}</span>{t.nav[id]}
            </button>
          ))}
          <button style={{ transitionDelay: '.36s' }} onClick={() => nav('contact')}><span>06</span>{t.nav.inscription}</button>
        </div>
        <div className="mmenu__foot">
          <LangSwitch big />
          <a href={tel(PHONE_MAIN)}>{PHONE_MAIN}</a>
        </div>
      </div>
    </header>
  );
}

/* ───────────────────────── hero ───────────────────────── */

function Hero() {
  const { t, lang } = useT();
  // split the title into words; *word* is the highlighted one
  const words = t.hero.title.split(' ');
  return (
    <section className="hero" id="top">
      <div className="hero__grain" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow"><span className="dot" />{t.hero.eyebrow}</p>
          <h1 className="hero__title" key={lang}>
            {words.map((w, i) => {
              const hl = w.startsWith('*');
              const clean = w.replace(/\*/g, '');
              return (
                <Fragment key={i}>
                  <span className="w" style={{ animationDelay: `${0.15 + i * 0.08}s` }}>
                    {hl ? <em>{clean}</em> : clean}
                  </span>{' '}
                </Fragment>
              );
            })}
          </h1>
          <p className="hero__lead">{rich(t.hero.lead)}</p>
          <div className="hero__ctas">
            <button className="btn btn--wine btn--lg" onClick={() => go('contact')}>
              {t.hero.cta} <Icon.arrow size={20} />
            </button>
            <a className="btn btn--ghost btn--lg" href={tel(PHONE_MAIN)}>
              <Icon.phone size={18} /> {PHONE_MAIN}
            </a>
          </div>
          <ul className="hero__stats">
            {t.hero.stats.map(([b, s]) => <li key={s}><b>{b}</b><span>{s}</span></li>)}
          </ul>
        </div>
        <div className="hero__art">
          <div className="hero__halo" />
          <TreeCanvas label={t.hero.treeAlt} />
          <div className="chip chip--hallo">Hallo! <span>👋</span></div>
          <div className="chip chip--testdaf"><Icon.cert size={20} /> {t.hero.testdaf} <b>TestDaF</b></div>
          <div className="chip chip--cafe"><Icon.coffee size={20} /> Sprachcafé</div>
          <p className="hero__hint">{t.hero.hint}</p>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>{m}<i>✦</i></span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── languages ───────────────────────── */

function UkFlag() {
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">
      <clipPath id="uk-t"><path d="M30 15h30v15zv15H0zH0V0zV0h30z" /></clipPath>
      <path d="M0 0v30h60V0z" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#uk-t)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

function Languages() {
  const { t } = useT();
  return (
    <section className="sec sec--paper" id="langues">
      <div className="wrap">
        <div className="sec__head" data-reveal>
          <p className="eyebrow">{t.langs.eyebrow}</p>
          <h2>{rich(t.langs.title)}</h2>
        </div>
        <div className="langs">
          {LANG_META.map((m, i) => {
            const l = t.langs.items[m.key];
            return (
              <article className={`lang lang--${m.key}`} key={m.key} data-reveal style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="lang__top">
                  <div className="lang__flag">
                    {m.key === 'de' ? m.flag.map((c) => <i key={c} style={{ background: c }} />) : <UkFlag />}
                  </div>
                  <span className="lang__badge">{l.badge}</span>
                </div>
                <p className="lang__native" lang={m.key}>{m.greet}</p>
                <h3>{l.name}</h3>
                <p className="lang__pitch">{l.pitch}</p>
                <ul>
                  {l.points.map((p) => <li key={p}><Icon.check size={18} />{p}</li>)}
                </ul>
                <button className="lang__go" onClick={() => go('contact')}>
                  {l.go} <Icon.arrow size={18} />
                </button>
                <span className="lang__big" aria-hidden="true">{m.key.toUpperCase()}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── levels ───────────────────────── */

function Sprout({ level }: { level: number }) {
  // the plant grows with the level: a small echo of the emblem
  const h = 30 + level * 22;
  const leaves = [
    { y: 0.85, s: 1, side: -1 }, { y: 0.7, s: 1, side: 1 }, { y: 0.52, s: 1.1, side: -1 },
    { y: 0.38, s: 1.1, side: 1 }, { y: 0.22, s: 1.2, side: -1 }, { y: 0.12, s: 1.2, side: 1 },
    { y: 0.02, s: 1.4, side: 0 },
  ];
  const shown = Math.min(leaves.length, 1 + level * 1.5);
  const colors = ['#E9A23B', '#D8682C', '#B8402A', '#9B2630', '#7A1F2B', '#E9A23B', '#D8682C'];
  return (
    <svg className="sprout" viewBox="0 0 120 170" aria-hidden="true">
      <ellipse cx="60" cy="160" rx="38" ry="6" fill="rgba(74,14,23,.15)" />
      <path d={`M60 160 Q ${56 + level} ${160 - h / 2} 60 ${160 - h}`} stroke="#4E1E17" strokeWidth={3 + level * 0.7} fill="none" strokeLinecap="round" style={{ transition: 'all .7s cubic-bezier(.2,.8,.2,1)' }} />
      {leaves.map((l, i) => {
        const y = 160 - h * (1 - l.y);
        const vis = i < shown;
        return (
          <g key={i} style={{ transform: `translate(${60 + l.side * 4}px, ${y}px) rotate(${l.side * 48}deg) scale(${vis ? l.s : 0})`, transition: `transform .6s ${0.05 * i}s cubic-bezier(.3,1.6,.5,1)` }}>
            <path d="M0 0 C 8 -6, 22 -6, 28 0 C 22 6, 8 6, 0 0Z" fill={colors[i]} transform={l.side === 0 ? 'rotate(-90)' : l.side < 0 ? 'scale(-1,1)' : ''} />
          </g>
        );
      })}
    </svg>
  );
}

function Levels() {
  const { t } = useT();
  const [lv, setLv] = useState(0);
  const L = t.levels.items[lv];
  return (
    <section className="sec sec--cream" id="niveaux">
      <div className="wrap">
        <div className="sec__head" data-reveal>
          <p className="eyebrow">{t.levels.eyebrow}</p>
          <h2>{rich(t.levels.title)}</h2>
        </div>
        <div className="levels" data-reveal>
          <div className="levels__track" role="tablist" aria-label={t.levels.tabs}>
            <div className="levels__line"><i style={{ width: `${(lv / (LEVEL_CODES.length - 1)) * 100}%` }} /></div>
            {LEVEL_CODES.map((code, i) => (
              <button
                key={code}
                role="tab"
                aria-selected={i === lv}
                className={`lvl ${i <= lv ? 'is-on' : ''} ${i === lv ? 'is-cur' : ''}`}
                onClick={() => setLv(i)}
              >
                <span className="lvl__dot">{code}</span>
                <span className="lvl__name">{t.levels.items[i].name}</span>
              </button>
            ))}
          </div>
          <div className="levels__panel">
            <Sprout level={lv} />
            <div className="levels__txt" key={lv}>
              <p className="levels__stage">{L.stage}</p>
              <h3><span>{LEVEL_CODES[lv]}</span> {L.name}</h3>
              <p>{L.text}</p>
              <div className="levels__nav">
                <button disabled={lv === 0} onClick={() => setLv(lv - 1)} aria-label={t.levels.prev}>←</button>
                <button disabled={lv === LEVEL_CODES.length - 1} onClick={() => setLv(lv + 1)} aria-label={t.levels.next}>→</button>
                <button className="btn btn--wine" onClick={() => go('contact')}>{t.levels.unknown}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── method / why ───────────────────────── */

function Why() {
  const { t } = useT();
  return (
    <section className="sec sec--wine" id="methode">
      <div className="wine-leaves" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => <span key={i} style={{ ['--i' as string]: i }} />)}
      </div>
      <div className="wrap">
        <div className="sec__head sec__head--light" data-reveal>
          <p className="eyebrow">{t.why.eyebrow}</p>
          <h2>{rich(t.why.title)}</h2>
          <p className="sec__sub">{t.why.sub}</p>
        </div>
        <div className="why">
          {t.why.items.map(([title, text], i) => {
            const I = Icon[WHY_ICONS[i]];
            return (
              <article className="why__card" key={i} data-reveal style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
                <span className="why__num">0{i + 1}</span>
                <span className="why__ic"><I size={30} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── démarches ───────────────────────── */

function Demarches() {
  const { t } = useT();
  const [open, setOpen] = useState(0);
  return (
    <section className="sec sec--paper" id="demarches">
      <div className="wrap demarches">
        <div className="demarches__side" data-reveal>
          <p className="eyebrow">{t.demarches.eyebrow}</p>
          <h2>{rich(t.demarches.title)}</h2>
          <p className="sec__sub dark">{t.demarches.sub}</p>
          <div className="demarches__img">
            <img src="./ig/p06.jpg" alt={t.demarches.imgAlt} loading="lazy" decoding="async" />
            <span className="sticker" lang="de">{rich(t.demarches.sticker)}</span>
          </div>
        </div>
        <ol className="acc" data-reveal>
          {t.demarches.items.map(([title, text], i) => (
            <li key={i} className={open === i ? 'is-open' : ''}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span className="acc__tag">0{i + 1}</span>
                <span className="acc__title">{title}</span>
                <span className="acc__plus" />
              </button>
              <div className="acc__body"><div><p>{text}</p></div></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── beyond the classroom ───────────────────────── */

function Beyond() {
  const { t } = useT();
  return (
    <section className="sec sec--cream" id="experience">
      <div className="wrap">
        <div className="sec__head sec__head--row" data-reveal>
          <div>
            <p className="eyebrow">{t.beyond.eyebrow}</p>
            <h2>{rich(t.beyond.title)}</h2>
          </div>
          <p className="sec__sub dark">{t.beyond.sub}</p>
        </div>
        <div className="beyond">
          {t.beyond.items.map(([title, sub, text], i) => (
            <article className="bcard" key={i} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="bcard__img"><img src={BEYOND_IMGS[i]} alt="" loading="lazy" decoding="async" /></div>
              <div className="bcard__txt">
                <p className="bcard__sub">{sub}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="cafe" data-reveal>
          <div className="cafe__ic"><Icon.coffee size={34} /></div>
          <div>
            <h3>{t.beyond.cafeTitle}</h3>
            <p>{t.beyond.cafeText}</p>
          </div>
          <a className="btn btn--gold" href={SPRACHCAFE_FORM} target="_blank" rel="noreferrer">{t.beyond.cafeBtn} <Icon.arrow size={18} /></a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── campus ───────────────────────── */

function Campus() {
  const { t } = useT();
  return (
    <section className="sec sec--paper" id="campus">
      <div className="wrap">
        <div className="sec__head" data-reveal>
          <p className="eyebrow">{t.campus.eyebrow}</p>
          <h2>{rich(t.campus.title)}</h2>
        </div>
        <div className="campus">
          {CAMPUS.map((c, i) => (
            <article className="camp" key={c.city} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
              {c.isNew && <span className="camp__new">{t.campus.isNew}</span>}
              <span className="camp__pin"><Icon.pin size={22} /></span>
              <p className="camp__region">{t.campus.region[c.region]}</p>
              <h3>{c.city}</h3>
              <p className="camp__note">{t.campus.notes[i]}</p>
              <a className="camp__tel" href={tel(c.phone)}><Icon.phone size={16} /> {c.phone}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── reviews + gallery ───────────────────────── */

function Community() {
  const { t } = useT();
  return (
    <section className="sec sec--cream community" id="avis">
      <div className="wrap">
        <div className="community__grid">
          <figure className="community__tree" data-reveal>
            <img src="./ig/p02.jpg" alt={t.community.treeAlt} loading="lazy" decoding="async" />
            <figcaption lang="de">{t.community.caption}</figcaption>
          </figure>
          <div>
            <div className="sec__head" data-reveal>
              <p className="eyebrow">{t.community.eyebrow}</p>
              <h2>{rich(t.community.title)}</h2>
            </div>
            <div className="reviews">
              {REVIEWS.map((r, i) => (
                <blockquote className="rev" key={r.name} data-reveal style={{ transitionDelay: `${i * 0.08}s` }} lang="fr">
                  <div className="rev__stars">{Array.from({ length: 5 }).map((_, k) => <Icon.star key={k} size={16} />)}</div>
                  <p>« {r.text} »</p>
                  <footer><b>{r.name}</b><span>{t.community.google}</span></footer>
                </blockquote>
              ))}
              <blockquote className="rev" data-reveal style={{ transitionDelay: '.16s' }}>
                <p>« {t.community.motto[1]} »</p>
                <footer><b>{t.community.students}</b><span>{t.community.motto[0]}</span></footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
      <div className="strip" aria-label={t.community.gallery}>
        <div className="strip__track">
          {[...GALLERY, ...GALLERY].map((g, i) => (
            <a key={i} href={INSTAGRAM} target="_blank" rel="noreferrer" tabIndex={i >= GALLERY.length ? -1 : 0}>
              <img src={g} alt="" loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
      </div>
      <div className="wrap strip__cta">
        <a className="btn btn--ghost" href={INSTAGRAM} target="_blank" rel="noreferrer"><Icon.insta size={18} /> {t.community.follow}</a>
      </div>
    </section>
  );
}

/* ───────────────────────── contact ───────────────────────── */

function Contact() {
  const { t } = useT();
  const c = t.contact;
  const [sent, setSent] = useState<null | string>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const f = new FormData(formRef.current!);
    setSent(String(f.get('name') || '').trim().split(' ')[0]);
  };
  const doneTitle = sent ? c.doneTitle.replace('{name}', sent) : c.doneTitle.replace(/,? ?\{name\}/, '');
  return (
    <section className="sec sec--wine contact" id="contact">
      <div className="wrap contact__grid">
        <div className="contact__copy" data-reveal>
          <p className="eyebrow">{c.eyebrow}</p>
          <h2>{rich(c.title)}</h2>
          <p className="sec__sub">{c.sub}</p>
          <div className="contact__lines">
            <a href={tel(PHONE_MAIN)}><Icon.phone size={18} /> {PHONE_MAIN}</a>
            <a href={tel(PHONE_ALT)}><Icon.phone size={18} /> {PHONE_ALT}</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer"><Icon.insta size={18} /> @educatreedz</a>
          </div>
        </div>
        <div className="form-card" data-reveal>
          {sent !== null ? (
            <div className="form-done">
              <div className="form-done__ic"><Icon.check size={34} /></div>
              <h3>{doneTitle}</h3>
              <p>{c.doneText}</p>
              <button className="btn btn--ghost-dark" onClick={() => setSent(null)}>{c.again}</button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit}>
              <label className="fld">
                <span>{c.name}</span>
                <input name="name" required autoComplete="name" placeholder={c.namePh} />
              </label>
              <label className="fld">
                <span>{c.phone}</span>
                <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder={c.phonePh} pattern="[0-9 +]{9,}" />
              </label>
              <fieldset className="seg">
                <legend>{c.lang}</legend>
                <label><input type="radio" name="lang" value="de" defaultChecked /><span>🇩🇪 {c.de}</span></label>
                <label><input type="radio" name="lang" value="en" /><span>🇬🇧 {c.en}</span></label>
              </fieldset>
              <div className="fld-row">
                <label className="fld">
                  <span>{c.level}</span>
                  <select name="level" defaultValue="?">
                    <option value="?">{c.levelUnknown}</option>
                    {LEVEL_CODES.map((code) => <option key={code}>{code}</option>)}
                  </select>
                </label>
                <label className="fld">
                  <span>{c.campus}</span>
                  <select name="campus" defaultValue={CAMPUS[0].city}>
                    {CAMPUS.map((x) => <option key={x.city}>{x.city}</option>)}
                  </select>
                </label>
              </div>
              <button className="btn btn--gold btn--lg btn--block" type="submit">
                {c.submit} <Icon.arrow size={20} />
              </button>
              <p className="form-note">{c.note}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── footer ───────────────────────── */

function Footer() {
  const { t } = useT();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__brand">
            <img src="./ig/logo.jpg" alt={t.footer.logoAlt} width={72} height={72} loading="lazy" decoding="async" />
            <p>{t.footer.about}</p>
            <LangSwitch />
          </div>
          <div className="foot__cols">
            <div>
              <h4>{t.footer.nav}</h4>
              {NAV_IDS.map((id) => <button key={id} onClick={() => go(id)}>{t.nav[id]}</button>)}
            </div>
            <div>
              <h4>{t.footer.campus}</h4>
              {CAMPUS.map((c) => <span key={c.city}>{c.city}</span>)}
            </div>
            <div>
              <h4>{t.footer.contact}</h4>
              <a href={tel(PHONE_MAIN)}>{PHONE_MAIN}</a>
              <a href={tel(PHONE_ALT)}>{PHONE_ALT}</a>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
        </div>
        <p className="foot__word" aria-hidden="true">EducaTree</p>
        <div className="foot__bot">
          <span>© {new Date().getFullYear()} EducaTree Language Institute</span>
          <span lang="de">Gemeinsam lernen · Gemeinsam wachsen</span>
        </div>
      </div>
    </footer>
  );
}

function MobileBar() {
  const { t } = useT();
  return (
    <div className="mbar">
      <a href={tel(PHONE_MAIN)} className="mbar__call" aria-label={`${t.ui.call} ${PHONE_MAIN}`}><Icon.phone size={20} /></a>
      <button className="btn btn--gold" onClick={() => go('contact')}>{t.ui.freeTest}</button>
    </div>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Locale>(initialLocale);
  const setLang = useCallback((l: Locale) => {
    setLangState(l);
    try { localStorage.setItem('educatree-lang', l); } catch { /* private mode */ }
    // soft cross-fade of the page text (compositor-only)
    document.querySelector('main')?.animate?.([{ opacity: 0.35 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
  }, []);
  const ctx = useMemo(() => ({ lang, t: DICTS[lang], setLang }), [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = DICTS[lang].meta.title;
  }, [lang]);

  useReveals();
  usePauseOffscreen();
  return (
    <LangContext.Provider value={ctx}>
      <Header />
      <main>
        <Hero />
        <Languages />
        <Levels />
        <Why />
        <Demarches />
        <Beyond />
        <Campus />
        <Community />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </LangContext.Provider>
  );
}
