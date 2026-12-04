'use client';
import { projects, projectBySlug } from '@/content/projects';
import { work } from '@/content/work';
import { ArrowUpRight } from '@/components/Icons';
import { MiniCard } from '@/components/MiniCard';
import { media } from '@/lib/media';
import { Link } from '@/lib/router';
import { projectPath } from '@/lib/routes';
import s from './Work.module.css';

// Le média est un peu plus large que son cadre (work-cards.html) : centré, à la hauteur du cadre,
// il rétrécit avec lui quand le cadre perd 24 px au survol.
const MEDIA_RATIO: Record<string, string> = { '4 / 5': '568 / 686', '4 / 3': '568 / 402', '5 / 3': '568 / 316' };

export function WorkView() {
  const feat = projectBySlug(work.featured)!;
  const items = projects.map((p, i) => ({ p, i, ratio: work.formats[i % work.formats.length] }));
  const cols = [items.filter((x) => x.i % 2 === 0), items.filter((x) => x.i % 2 === 1)];

  return (
    <div className={s.page} data-view="work">
      <aside className={s.aside} aria-label="Présentation">
        <div className={s.head}>
          <h1 className="t-title">{work.title}</h1>
          <p className="t-title c-2">{work.subtitle}</p>
        </div>
        <MiniCard className={s.feat} href={projectPath(feat.slug)} img={feat.thumb!.id} bg={feat.thumb!.bg} title={feat.name} text={feat.summary} meta={feat.sector} />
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
                  <span className={s.frame}>
                    <span className={s.media} style={{ aspectRatio: MEDIA_RATIO[ratio] }}>
                      <img src={media(p.cover.id)} alt={p.cover.alt} style={{ background: p.cover.bg, objectFit: ratio === '4 / 5' && p.cover.portraitFit ? 'contain' : 'cover' }} />
                    </span>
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
