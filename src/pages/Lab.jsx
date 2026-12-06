import { EDGE, LAB } from '../site/data.js';
import { LabRoles, PhotoSlot } from '../site/Diagrams.jsx';
import PageHead from './PageHead.jsx';

export default function Lab() {
  return (
    <>
      <PageHead
        kicker="Lab"
        title="The lab is the proof"
        lede="Three Proxmox nodes behind a UniFi gateway, with a VPS at the public edge. The network, DNS and monitoring case studies ran here."
      />
      <section className="sec" aria-labelledby="lab-h">
        <div className="wrap">
          <h2 className="h2" id="lab-h">By role</h2>
          <div className="lab">
            <figure className="fig">
              <div className="panel"><LabRoles /></div>
              <figcaption>By role, from the as-built record of 2026-11-01. No addresses or host names. The Kubernetes node runs on a fourth, spare Proxmox host that this record does not show yet.</figcaption>
            </figure>
            <div className="lab-side">
              <PhotoSlot />
            </div>
          </div>
          <div className="table-scroll">
            <table className="fleet">
              <caption className="sr-only">Lab nodes, hardware and what each runs</caption>
              <thead>
                <tr><th scope="col">Node</th><th scope="col">Hardware</th><th scope="col">Runs</th></tr>
              </thead>
              <tbody>
                {LAB.map((n) => (
                  <tr key={n.id}>
                    <th scope="row">{n.label}</th>
                    <td>{n.hardware}, {n.ramGB}GB RAM, {n.storage}</td>
                    <td>{n.services.map((s) => s.purpose).join(', ')}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">{EDGE.label}</th>
                  <td>{EDGE.hardware}</td>
                  <td>{EDGE.services.map((s) => s.purpose).join(', ')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
