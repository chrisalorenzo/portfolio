import { AllowList, HaDns, K8sLayers } from './Diagrams.jsx';

export function Status({ s, children }) {
  return <span className={`st st-${s}`}>{children ?? s}</span>;
}

export function Checks({ checks }) {
  return (
    <div className="panel panel-pad">
      <p className="panel-title">{checks.title}</p>
      <div className="table-scroll">
        <table className="checks">
          <thead>
            <tr>{checks.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {checks.rows.map(([name, detail, state]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{detail}</td>
                <td><Status s={state}>{state}</Status></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DiagramPanel({ Diagram, slug }) {
  const dialog = `diagram-${slug}`;
  return (
    <figure className="diagram-figure">
      <div className="panel">
        <Diagram id={`dg-${slug}`} />
        <button className="btn btn-ghost diagram-open" type="button" data-diagram-open={dialog}
          aria-haspopup="dialog" aria-controls={dialog} hidden>Enlarge diagram</button>
      </div>
      <dialog id={dialog} className="diagram-dialog" aria-label="Enlarged case study diagram" data-pagefind-ignore="all">
        <form method="dialog"><button className="btn btn-ghost" autoFocus>Close diagram</button></form>
        <div className="diagram-scroll" role="region" aria-label="Scrollable diagram" tabIndex={0}><Diagram id={`dg-${slug}-zoom`} /></div>
      </dialog>
    </figure>
  );
}

/* The picture that goes with a case: a diagram, its check table, or both. */
export function CaseVisual({ c, full = false }) {
  const panel = (Diagram) => <DiagramPanel Diagram={Diagram} slug={c.slug} />;
  if (c.visual === 'checks') {
    return (
      <div className="case-vis">
        {full && panel(AllowList)}
        <Checks checks={c.checks} />
      </div>
    );
  }
  if (c.visual === 'dns') return <div className="case-vis">{panel(HaDns)}</div>;
  if (c.visual === 'layers') return <div className="case-vis">{panel(K8sLayers)}</div>;
  return <div className="case-vis"><Checks checks={c.checks} /></div>;
}

export function CaseSummary({ c, i }) {
  return (
    <article className={`case${i % 2 ? ' case-flip' : ''}`} aria-labelledby={`case-${c.slug}`}>
      <div className="case-copy">
        <p className="case-meta"><Status s={c.status} /> {c.kicker}</p>
        <h3 id={`case-${c.slug}`}><a href={`/work/${c.slug}/`}>{c.title}</a></h3>
        <p>{c.problem}</p>
        <p className="result">{c.result}</p>
        <ul className="stack" aria-label="Tools">{c.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <a className="link" href={`/work/${c.slug}/`}>Read the case study<span className="sr-only">: {c.title}</span></a>
      </div>
      <CaseVisual c={c} />
    </article>
  );
}

export function SideList({ items }) {
  return (
    <ul className="also">
      {items.map((p) => (
        <li key={p.id} id={p.id}>
          <Status s={p.status} />
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          {p.link && <a className="link" href={p.link}>Repository<span className="sr-only">: {p.title}</span></a>}
        </li>
      ))}
    </ul>
  );
}
