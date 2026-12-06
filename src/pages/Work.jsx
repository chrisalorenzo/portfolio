import { CASES, SIDE } from '../site/data.js';
import { CaseSummary, SideList } from '../site/Parts.jsx';
import PageHead from './PageHead.jsx';

export default function Work() {
  return (
    <>
      <PageHead
        kicker="Work"
        title="Case studies, strongest first"
        lede="Each case study has the same five parts: the problem, the constraints, what I did, the outcome with numbers, and what I'd do next."
      />
      <section className="sec" aria-labelledby="cases-h">
        <div className="wrap">
          <h2 className="sr-only" id="cases-h">Case studies</h2>
          {CASES.map((c, i) => <CaseSummary key={c.slug} c={c} i={i} />)}
        </div>
      </section>
      <section className="sec sec-alt" aria-labelledby="side-h">
        <div className="wrap">
          <p className="kicker">Smaller projects</p>
          <h2 className="h2" id="side-h">Side projects, one line each</h2>
          <SideList items={SIDE} />
        </div>
      </section>
    </>
  );
}
