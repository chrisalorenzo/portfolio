import { CASES, EMAIL, EXPERIENCE, NOTES, RESUME, SIDE, BLOG } from '../site/data.js';
import { AllowList, GridBg } from '../site/Diagrams.jsx';
import { CaseSummary, SideList } from '../site/Parts.jsx';

const PROOF = [
  ['network-segmentation', 'Segmented my home network:', '4 tests that passed for the wrong reason, each fixed.'],
  ['ha-dns', 'Highly available DNS:', 'byte-identical gravity sets, failover proven.'],
  ['kubernetes-platform', 'Kubernetes:', 'one-node Talos cluster on Proxmox, 6 platform layers, backup restore proven.'],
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
            <p className="lede">I run Tier 2 escalations at work and a segmented, monitored Proxmox lab at home.</p>
            <ul className="proof" aria-label="Proof points">
              {PROOF.map(([slug, lead, rest]) => (
                <li key={slug}><span><a href={`/work/${slug}/`}>{lead}</a> {rest}</span></li>
              ))}
            </ul>
            <p className="actions">
              <a className="btn" href={RESUME}>Download resume</a>
              <a className="btn btn-ghost" href={`mailto:${EMAIL}`}>Email me</a>
            </p>
          </div>
          <figure className="fig">
            <div className="panel"><AllowList /></div>
            <figcaption>The allow list after segmentation, by role. Moving paths are allowed traffic; drawn from the case study, not a live feed.</figcaption>
          </figure>
        </div>
      </section>

      <section className="sec" aria-labelledby="work-h">
        <div className="wrap">
          <p className="kicker">Work</p>
          <h2 className="h2" id="work-h">Case studies, strongest first</h2>
          {CASES.map((c, i) => <CaseSummary key={c.slug} c={c} i={i} />)}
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
