'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { contact as c } from '@/content/contact';
import { site } from '@/content/site';
import { ContactWidget } from '@/components/ContactWidget';
import { ArrowUpRight } from '@/components/Icons';
import { Link } from '@/lib/router';
import s from './Contact.module.css';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;
type Status = 'idle' | 'sending' | 'sent' | 'failed';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Chevron() {
  return <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true" style={{ display: 'block' }}><path d="M1.6 3.4 L5 6.8 L8.4 3.4" stroke="currentColor" strokeWidth="1" strokeLinecap="square" fill="none" /></svg>;
}

export function ContactView() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [forceFail, setForceFail] = useState(false);
  const [type, setType] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLDivElement>(null);
  const rows = useRef<HTMLDivElement>(null);

  // Desktop (vidéo Koto) : en fin de page, le filet de la dernière ligne (Réseaux) vient se caler sur le bas de la phrase
  // collée. On règle la marge basse des lignes pour que la course s'arrête exactement là.
  useEffect(() => {
    const r = rows.current, sd = side.current;
    if (!r || !sd) return;
    const fit = () => {
      if (!matchMedia('(min-width: 1194px)').matches) { r.style.paddingBottom = ''; return; }
      r.style.paddingBottom = '0px';
      const last = r.lastElementChild as HTMLElement | null;
      const title = sd.querySelector('p');
      const page = sd.parentElement;
      if (!last || !title || !page) return;
      const H = innerHeight;
      const docEnd = document.documentElement.scrollHeight;
      const pageBottom = page.getBoundingClientRect().bottom + scrollY;
      const tb = title.getBoundingClientRect().bottom - sd.getBoundingClientRect().top;
      const lastTop = last.getBoundingClientRect().top + scrollY;
      const foot = docEnd - pageBottom; // la colonne collée remonte de la hauteur du pied de page en toute fin de course
      r.style.paddingBottom = `${Math.max(0, H - tb + foot - (docEnd - lastTop))}px`;
    };
    fit();
    const ro = new ResizeObserver(() => requestAnimationFrame(fit));
    r.querySelectorAll(':scope > *').forEach((el) => ro.observe(el));
    addEventListener('resize', fit);
    return () => { ro.disconnect(); removeEventListener('resize', fit); r.style.paddingBottom = ''; };
  }, []);

  const validate = (fd: FormData): Errors => {
    const e: Errors = {};
    if (!String(fd.get('nom') ?? '').trim()) e.name = c.errors.name;
    if (!EMAIL.test(String(fd.get('email') ?? '').trim())) e.email = c.errors.email;
    if (!String(fd.get('message') ?? '').trim()) e.message = c.errors.message;
    return e;
  };

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = validate(new FormData(ev.currentTarget));
    setErrors(e);
    const first = (['name', 'email', 'message'] as const).find((k) => e[k]);
    if (first) { document.getElementById(`f-${first}`)?.focus(); return; }
    // Envoi simulé : aucun réseau. L'échec se force avec la case du prototype.
    setStatus('sending');
    window.setTimeout(() => {
      if (forceFail) setStatus('failed');
      else { setStatus('sent'); requestAnimationFrame(() => sentRef.current?.focus()); }
    }, 900);
  };

  const reset = () => { form.current?.reset(); setType(''); setErrors({}); setStatus('idle'); };
  const err = (k: keyof Errors) => errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `e-${k}` } : {};

  return (
    <div className={s.page}>
      <div className={s.side} ref={side} data-reveal-skip>
        <h1 className="t-sec">{c.title}</h1>
        <p className="t-sec c-2">{c.subtitle}</p>
      </div>

      <div className={s.rows} ref={rows}>
        <div className={s.row}>
          <div className={`${s.rowHead} t-small`}><h2>{c.formRow.title}</h2><p className="c-2">{c.formRow.sub}</p></div>
          <div className={s.rowBody}>
            {status === 'sent' ? (
              <div ref={sentRef} tabIndex={-1} className={s.sent} role="status">
                <p className="t-title">{c.sent.title}</p>
                <p className="t-body c-2">{c.sent.text}</p>
                <p className={`${s.sim} t-small`}>{c.simNote}</p>
                <div className={s.sentActions}>
                  <Link href="/work/" className={`${s.btn} ${s.glass}`}><span className="t-over">{c.sent.projects}</span></Link>
                  <button type="button" className={s.btn} onClick={reset}><span className="t-over">{c.sent.again}</span></button>
                </div>
              </div>
            ) : (
              <form ref={form} aria-label="Formulaire de contact" className={s.form} noValidate onSubmit={onSubmit}>
                <div className={s.field}>
                  <label htmlFor="f-name" className="t-over">Nom</label>
                  <input id="f-name" name="nom" type="text" autoComplete="name" required placeholder={c.fields.name.placeholder} {...err('name')} />
                  {errors.name && <p id="e-name" className={`${s.error} t-small`}>{errors.name}</p>}
                </div>
                <div className={s.field}>
                  <label htmlFor="f-email" className="t-over">{c.fields.email.label}</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" required placeholder={c.fields.email.placeholder} {...err('email')} />
                  {errors.email && <p id="e-email" className={`${s.error} t-small`}>{errors.email}</p>}
                </div>
                <div className={s.field}>
                  <label htmlFor="f-type" className="t-over"><span>{c.fields.type.label}</span><span className={s.optional}>{c.fields.type.optional}</span></label>
                  <div className={s.select}>
                    <select id="f-type" name="type" value={type} onChange={(e) => setType(e.target.value)} data-empty={type === ''}>
                      <option value="">{c.fields.type.placeholder}</option>
                      {c.fields.type.options.map((o) => <option key={o}>{o}</option>)}
                    </select>
                    <span aria-hidden="true"><Chevron /></span>
                  </div>
                </div>
                <div className={s.field}>
                  <label htmlFor="f-message" className="t-over">{c.fields.message.label}</label>
                  <textarea id="f-message" name="message" required placeholder={c.fields.message.placeholder} {...err('message')} />
                  {errors.message && <p id="e-message" className={`${s.error} t-small`}>{errors.message}</p>}
                </div>
                <div className={s.submitRow}>
                  <button type="submit" className={`${s.submit} ${s.glass}`} disabled={status === 'sending'}>
                    <span className="t-over">{status === 'sending' ? c.sending : c.submit}</span><ArrowUpRight />
                  </button>
                  {status === 'failed' && <p className={`${s.error} t-small`} role="alert">{c.failure}</p>}
                  <p className="t-small c-2">{c.privacy} <Link href="/confidentialite/" className={s.u}>{c.privacyLink}</Link></p>
                  <div className={`${s.sim} t-small`}>
                    <p>{c.simNote}</p>
                    <label><input type="checkbox" checked={forceFail} onChange={(e) => setForceFail(e.target.checked)} /> {c.simFail}</label>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className={s.row}>
          <div className={`${s.rowHead} t-small`}><h2>{c.directRow.title}</h2><p className="c-2">{c.directRow.sub}</p></div>
          <div className={`${s.rowBody} ${s.direct}`}>
            <div className={`${s.person} t-small`}><h3>{site.owner}</h3><p className="c-2">{site.role}</p></div>
            <div className={`${s.coords} t-mono`}>
              <a href={`mailto:${site.email}`} className="u-link">{site.email}</a>
              <a href={site.phoneHref} className="u-link">{site.phone}</a>
              <p className="c-2">Paris, France</p>
            </div>
          </div>
          <ContactWidget className={s.card} />
        </div>

        <div className={`${s.row} ${s.social}`}>
          <div className={`${s.rowHead} t-small`}><h2>{c.socialRow.title}</h2></div>
          <ul className={`${s.rowBody} t-small`}>
            {site.socials.map((n) => <li key={n.label}><a href={n.href} className="c-2 u-link" aria-disabled="true" onClick={(e) => e.preventDefault()} title="Lien à fournir">{n.label}</a></li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
