import PageHead from './PageHead.jsx';

export default function NotFound() {
  return (
    <PageHead kicker="404" title="Page not found" lede="That address does not point to a page here.">
      <p className="actions page-meta">
        <a className="btn" href="/">Back to the portfolio</a>
        <a className="btn btn-ghost" href="/work/">See the work</a>
      </p>
    </PageHead>
  );
}
