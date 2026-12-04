'use client';
import { projects, projectBySlug } from '@/content/projects';
import { work } from '@/content/work';
import { ArrowUpRight } from '@/components/Icons';
import { media } from '@/lib/media';
import { Link } from '@/lib/router';
import { projectPath } from '@/lib/routes';
import s from './Work.module.css';

export function WorkView() {
  const feat = projectBySlug(work.featured)!;
  const items = projects.map((p, i) => ({ p, i, ratio: work.formats[i % work.formats.length] }));
  const cols = [items.filter((x) => x.i % 2 === 0), items.filter((x) => x.i % 2 === 1)];

  return (
    <div className={s.page}>
      <aside className={s.aside} aria-label="Présentation">
        <div className={s.head}>
          <h1 className="t-title">{work.title}</h1>
          <p className="t-title c-2">{work.subtitle}</p>
        </div>
        <Link href={projectPath(feat.slug)} className={s.feat}>
          {feat.thumb && <img src={media(feat.thumb.id)} alt="" style={{ background: feat.thumb.bg }} />}
          <span className={s.featText}>
            <span className="t-body">{feat.name}</span>
            <span className="t-body c-2">{feat.summary}</span>
            <span className={`${s.featSector} t-over-s`}>{feat.sector}</span>
          </span>
          <span className={s.gl} aria-hidden="true"><span className={s.glPill}><i /></span><ArrowUpRight /></span>
        </Link>
      </aside>

      {/* Mobile et tablette : liste avec légende sous l'image */}
      <div className={s.list}>
        <div className={`${s.count} t-over`}><p>{work.allLabel}</p><p>({projects.length})</p></div>
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={projectPath(p.slug)} className={s.mcard}>
                <picture>
                  {p.coverMobile && <source media="(max-width: 833px)" srcSet={media(p.coverMobile.id)} />}
                  <img src={media(p.cover.id)} alt={p.cover.alt} style={{ background: p.cover.bg }} loading="lazy" decoding="async" />
                </picture>
                <span className={s.mcap}>
                  <span className="t-body">{p.name}</span>
                  <span className="t-body c-2">{p.summary}</span>
                  <span className={s.marrow} aria-hidden="true"><ArrowUpRight /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop : grille en quinconce, légende au survol */}
      <div className={s.grid}>
        {cols.map((col, c) => (
          <ul key={c} className={s.col}>
            {col.map(({ p, ratio }) => (
              <li key={p.slug}>
                <Link href={projectPath(p.slug)} className={s.card} style={{ aspectRatio: ratio }}>
                  <span className={s.media}>
                    <img src={media(p.cover.id)} alt={p.cover.alt} style={{ background: p.cover.bg, objectFit: ratio === '4 / 5' && p.cover.portraitFit ? 'contain' : 'cover' }} />
                    <span className={s.veil} />
                  </span>
                  <span className={s.cap}><span>{p.name}</span><span className="c-2">{p.summary}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
