import { SKILLS } from '../site/data.js';
import { CaseVisual, Status } from '../site/Parts.jsx';
import PageHead from './PageHead.jsx';

const LABELS = [
  ['problem', 'Problem'],
  ['constraints', 'Constraints'],
  ['did', 'What I did'],
  ['outcome', 'Outcome'],
  ['next', "What I'd do next"],
];

const paras = (list) => list.map((t) => <p key={t}>{t}</p>);

export function skillsFor(slug) {
  const href = `/work/${slug}/`;
  return SKILLS.flatMap(([, rows]) => rows).filter(([, , proof]) => proof.includes(href)).map(([name]) => name);
}

export default function Case({ c }) {
  const skills = skillsFor(c.slug);
  return (
    <>
      <PageHead kicker={c.kicker} title={c.title} lede={c.problem} crumbs={[['/work/', 'Work']]}>
        <p className="case-meta page-meta">
          <Status s={c.status} />
          <span>{c.stack.join(', ')}</span>
        </p>
      </PageHead>
      <section className="sec" aria-labelledby="shape-h">
        <div className="wrap">
          <h2 className="sr-only" id="shape-h">The case in five parts</h2>
          <dl className="shape">
            {LABELS.map(([key, label]) => (
              <div key={key} id={key === 'outcome' ? 'outcome' : undefined}>
                <dt>{label}</dt>
                <dd>
                  {key === 'outcome' && (
                    <ul className="numbers" aria-label="Outcome in numbers">
                      {c.shape.numbers.map(([n, what, source]) => (
                        <li key={what}><a href={source}><b>{n}</b><span>{what}</span></a></li>
                      ))}
                    </ul>
                  )}
                  {key === 'outcome' ? <div id="verification">{paras(c.shape[key])}</div> : paras(c.shape[key])}
                  {key === 'outcome' && <CaseVisual c={c} full />}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="sec sec-alt" aria-labelledby="evidence-h">
        <div className="wrap">
          <p className="kicker">Evidence</p>
          <h2 className="h2" id="evidence-h">Where to check it</h2>
          {c.evidence.length > 0 && (
            <ul className="evidence">
              {c.evidence.map(([label, href]) => <li key={href}><a className="link" href={href}>{label}</a></li>)}
            </ul>
          )}
          {c.evidenceNote && <p className="sec-note">{c.evidenceNote}</p>}
          <h3 className="h3-sec">Skills this case proves</h3>
          <ul className="stack">
            {skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <p><a className="link" href="/skills/">The full skills matrix</a></p>
        </div>
      </section>
    </>
  );
}
