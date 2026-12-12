import { BLOG, EMAIL, GITHUB, LINKEDIN, RESUME } from './data.js';

const buildmeta = import.meta.glob('./buildmeta.json', { eager: true, import: 'default' })['./buildmeta.json'];

const NAV = [
  ['/work/', 'Work'],
  ['/skills/', 'Skills'],
  ['/lab/', 'Lab'],
];

function Header({ path }) {
  return (
    <header className="head">
      <div className="wrap head-in">
        <a className="brand" href="/">
          <span className="mark" aria-hidden="true">CL</span>
          <span className="name">Christopher Lorenzo</span>
        </a>
        <nav aria-label="Main">
          <ul>
            {NAV.map(([href, label]) => (
              <li key={href}>
                <a href={href} aria-current={path.startsWith(href) ? 'page' : undefined}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button className="search-btn" type="button" data-search-open aria-haspopup="dialog" aria-controls="search" aria-label="Search the site">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
          <span className="lbl">Search</span>
          <kbd aria-hidden="true">/</kbd>
        </button>
        <a className="btn" href={RESUME}>Resume</a>
      </div>
    </header>
  );
}

function SearchDialog() {
  return (
    <dialog className="search" id="search" aria-label="Search the site">
      <form role="search">
        <label className="sr-only" htmlFor="search-q">Search</label>
        <input id="search-q" type="search" placeholder="Search case studies, skills, the lab" autoComplete="off" />
        <button className="search-close" type="button">esc</button>
      </form>
      <p className="search-status" role="status"></p>
      <ul className="search-results"></ul>
    </dialog>
  );
}

export function Cta() {
  return (
    <section className="cta" aria-labelledby="cta-h">
      <div className="wrap">
        <p className="kicker">Contact</p>
        <h2 id="cta-h">Network, infrastructure and security work is what I want more of.</h2>
        <p>Email reaches me fastest. The resume has the full history; LinkedIn has the rest.</p>
        <p className="actions">
          <a className="btn" href={`mailto:${EMAIL}`}>Email {EMAIL}</a>
          <a className="btn btn-ghost" href={RESUME}>Resume (PDF)</a>
          <a className="btn btn-ghost" href={LINKEDIN}>LinkedIn</a>
        </p>
      </div>
    </section>
  );
}

function Footer() {
  const updated = buildmeta?.buildDate;
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <nav aria-label="Elsewhere">
          <ul>
            <li><a href={BLOG}>Blog</a></li>
            <li><a href={GITHUB}>GitHub</a></li>
            <li><a href={LINKEDIN}>LinkedIn</a></li>
            <li><a href={RESUME}>Resume (PDF)</a></li>
          </ul>
        </nav>
        <p className="fine">
          Set in Rethink Sans and JetBrains Mono, both SIL OFL. Built and run by Christopher Lorenzo.
          {updated ? ` Site updated ${updated}.` : ''}
        </p>
      </div>
    </footer>
  );
}

/* Every page: skip link, header, search, main, the contact call to action,
   footer. Only <main> is indexed for search. */
export function Page({ path, index = true, children }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header path={path} />
      <SearchDialog />
      <main id="main" tabIndex={-1} data-route={path} {...(index ? { 'data-pagefind-body': '' } : {})}>{children}</main>
      <Cta />
      <Footer />
      <script src="/portfolio.js" defer />
    </>
  );
}
