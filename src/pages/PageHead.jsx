import { GridBg } from '../site/Diagrams.jsx';

export default function PageHead({ kicker, title, lede, crumbs, children }) {
  return (
    <header className="page-head">
      <GridBg />
      <div className="wrap page-head-in">
        {crumbs && (
          <p className="crumbs">
            {crumbs.map(([href, label]) => (
              <span key={href}><a href={href}>{label}</a> / </span>
            ))}
            <span>{kicker}</span>
          </p>
        )}
        {!crumbs && kicker && <p className="kicker">{kicker}</p>}
        <h1>{title}</h1>
        {lede && <p className="page-lede">{lede}</p>}
        {children}
      </div>
    </header>
  );
}
