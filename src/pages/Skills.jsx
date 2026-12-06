import { CASES, CERTS, SIDE, SKILLS } from '../site/data.js';
import { Status } from '../site/Parts.jsx';
import PageHead from './PageHead.jsx';

const names = Object.fromEntries([
  ...CASES.map((c) => [`/work/${c.slug}/`, c.title]),
  ...SIDE.map((p) => [`/work/#${p.id}`, p.title]),
  ['/lab/', 'The lab'],
]);

export default function Skills() {
  return (
    <>
      <PageHead
        kicker="Skills"
        title="Skills, each linked to the work that proves it"
        lede="Every row points at a case study or project on this site. If I cannot point at the work, the skill is not on this page."
      />
      <section className="sec" aria-labelledby="matrix-h">
        <div className="wrap">
          <h2 className="h2" id="matrix-h">Skills matrix</h2>
          <div className="table-scroll">
            <table className="matrix">
              <caption>Grouped by area. The last column links to the proof.</caption>
              <thead>
                <tr><th scope="col">Skill</th><th scope="col">What I did with it</th><th scope="col">Proved in</th></tr>
              </thead>
              {SKILLS.map(([group, rows]) => (
                <tbody key={group}>
                  <tr className="grp"><th scope="colgroup" colSpan={3}>{group}</th></tr>
                  {rows.map(([skill, what, proof]) => (
                    <tr key={skill}>
                      <th scope="row">{skill}</th>
                      <td>{what}</td>
                      <td>
                        {proof.map((href, i) => (
                          <span key={href}>{i > 0 && ', '}<a href={href}>{names[href]}</a></span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="note">Desk skills from the day job (Microsoft 365, Active Directory and Entra ID, Intune, Jira Service Management) are on the <a href="/resume.pdf">resume</a>. That work runs on my employer&rsquo;s systems, so there is nothing public to link.</p>
        </div>
      </section>
      <section className="sec sec-alt" id="certifications" aria-labelledby="certs-h">
        <div className="wrap">
          <p className="kicker">Certifications</p>
          <h2 className="h2" id="certs-h">On the desk now</h2>
          <ol className="track">
            {CERTS.map((c) => (
              <li key={c.name} className={`step${c.status ? ` step-${c.status}` : ''}`}>
                <span className="step-dot" aria-hidden="true"></span>
                <h3>{c.name}</h3>
                <p>{c.status ? <Status s={c.status}>{c.word}</Status> : c.word}</p>
              </li>
            ))}
          </ol>
          <p className="note">None of these is claimed as earned. Network+ is the one I am studying now.</p>
        </div>
      </section>
    </>
  );
}
