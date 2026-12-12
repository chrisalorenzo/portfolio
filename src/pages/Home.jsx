import { CASES, EMAIL, EXPERIENCE, NOTES, RESUME, SIDE, BLOG } from '../site/data.js';
import { AllowList, GridBg } from '../site/Diagrams.jsx';
import { CaseSummary, SideList } from '../site/Parts.jsx';

const METRICS = [
  ['1 → 7', 'Network segments', '/work/network-segmentation/#outcome'],
  ['2', 'Resolvers after cutover', '/work/ha-dns/#outcome'],
  ['1 → 3', 'Talos control-plane nodes', '/work/kubernetes-platform/#outcome'],
];

const PROOF = [
  ['network-segmentation', 'Network segmentation', 'default block across seven segments.'],
  ['ha-dns', 'DNS cutover', 'moved to the services network and tested failover.'],
  ['kubernetes-platform', 'Kubernetes recovery', 'three Talos control planes, etcd snapshot decrypted and workload backup restored.'],
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-h">
        <GridBg />
        <div className="wrap hero-in">
          <div>
            <p className="role">IT Service Desk Analyst II, Tier 2 escalations, Hialeah, FL</p>
            <h1 id="hero-h">Christopher Lorenzo</h1>
            <p className="lede">I handle Tier 2 escalations and am looking for a network or infrastructure role.</p>
            <ul className="proof" aria-label="Proof points">
              {PROOF.map(([slug, lead, rest]) => (
                <li key={slug}><span><a href={`/work/${slug}/`}>{lead}</a> · {rest}</span></li>
              ))}
            </ul>
            <p className="actions">
              <a className="btn" href={RESUME}>Download resume</a>
              <a className="btn btn-ghost" href={`mailto:${EMAIL}`}>Email me</a>
            </p>
          </div>
          <figure className="fig">
            <div className="panel"><AllowList /></div>
            <figcaption>The firewall allow list after segmentation. The DNS resolver is on the services network.</figcaption>
          </figure>
        </div>
      </section>

      <section className="metrics-band" aria-label="Lab outcomes">
        <ul className="wrap metrics">
          {METRICS.map(([value, label, href]) => (
            <li key={href}><a href={href}><strong>{value}</strong><span>{label}</span></a></li>
          ))}
        </ul>
      </section>

      <section className="sec" aria-labelledby="work-h">
        <div className="wrap">
          <p className="kicker">Work</p>
          <h2 className="h2" id="work-h">Case studies, strongest first</h2>
          {CASES.map((c, i) => <CaseSummary key={c.slug} c={c} i={i} />)}
          <p><a className="link" href="/skills/">Skills and the work that proves them</a></p>
          <SideList items={SIDE} />
        </div>
      </section>

      <section className="sec sec-alt" aria-labelledby="exp-h">
        <div className="wrap exp-in exp">
          <div>
            <p className="kicker">Experience</p>
            <h2 className="h2" id="exp-h">{EXPERIENCE.role}</h2>
            <ul>{EXPERIENCE.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
          <blockquote>
            <p>&ldquo;{EXPERIENCE.quote}&rdquo;</p>
            <footer>{EXPERIENCE.cite}</footer>
          </blockquote>
        </div>
      </section>

      <section className="sec" aria-labelledby="notes-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <p className="kicker">Lab notes</p>
              <h2 className="h2" id="notes-h">Written up on the blog</h2>
            </div>
            <a className="link" href={`${BLOG}/posts/`}>All posts</a>
          </div>
          <ul className="notes">
            {NOTES.map((n) => (
              <li key={n.href}>
                <a href={n.href}>
                  <p><time dateTime={n.date}>{n.label}</time></p>
                  <h3>{n.title}</h3>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
