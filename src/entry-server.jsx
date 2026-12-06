import { renderToStaticMarkup } from 'react-dom/server';
import { CASES } from './site/data.js';
import { Page } from './site/Layout.jsx';
import Home from './pages/Home.jsx';
import Work from './pages/Work.jsx';
import Case from './pages/Case.jsx';
import Skills from './pages/Skills.jsx';
import Lab from './pages/Lab.jsx';
import NotFound from './pages/NotFound.jsx';

/* Every page the build writes. og is the text on the page's social card. */
export const routes = [
  {
    path: '/',
    title: 'Christopher Lorenzo: network, infrastructure and security work',
    description: 'Tier 2 service desk analyst. At home I run a segmented, monitored Proxmox lab and write down what breaks. Case studies, skills and resume.',
    og: { kicker: 'Portfolio', title: 'Christopher Lorenzo', sub: 'Network, infrastructure and security work, with the evidence.' },
    page: () => <Home />,
  },
  {
    path: '/work/',
    title: 'Work: case studies | Christopher Lorenzo',
    description: 'Case studies, strongest first: network segmentation, highly available DNS, a Kubernetes platform and service desk automation.',
    og: { kicker: 'Work', title: 'Case studies, strongest first', sub: 'Problem, constraints, what I did, outcome, what I would do next.' },
    page: () => <Work />,
  },
  ...CASES.map((c) => ({
    path: `/work/${c.slug}/`,
    title: `${c.title} | Christopher Lorenzo`,
    description: `${c.problem} ${c.result}`,
    og: { kicker: `Case study: ${c.kicker}`, title: c.title, sub: c.shape.numbers.slice(0, 2).map(([n, w]) => `${n} ${w}`).join(' · ') },
    page: () => <Case c={c} />,
  })),
  {
    path: '/skills/',
    title: 'Skills and certifications | Christopher Lorenzo',
    description: 'A skills matrix where every skill links to the case study that proves it, and certification status: Network+ studying now, Security+ next.',
    og: { kicker: 'Skills', title: 'Skills, each linked to the proof', sub: 'Network+ studying now. Security+ next. None claimed as earned.' },
    page: () => <Skills />,
  },
  {
    path: '/lab/',
    title: 'The lab | Christopher Lorenzo',
    description: 'The home lab by role: a UniFi gateway, three Proxmox nodes and a VPS edge. No addresses or host names.',
    og: { kicker: 'Lab', title: 'The lab is the proof', sub: 'Three Proxmox nodes behind a UniFi gateway, a VPS at the edge.' },
    page: () => <Lab />,
  },
  {
    path: '/404',
    file: '404.html',
    title: 'Page not found | Christopher Lorenzo',
    description: 'That address does not point to a page here.',
    noindex: true,
    og: null,
    page: () => <NotFound />,
  },
];

export function render(route) {
  return renderToStaticMarkup(
    <Page path={route.path} index={!route.noindex}>{route.page()}</Page>,
  );
}
