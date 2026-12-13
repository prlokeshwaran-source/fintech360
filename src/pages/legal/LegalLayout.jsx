import '../../styles/pages/LegalLayout.css';

export default function LegalLayout({ title, intro, children }) {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <a className="legal-brand" href="/" aria-label="finbank360 home">
          <span className="brand-mark">F</span>
          <span>finbank<span className="brand-light">360</span></span>
        </a>
        <a className="legal-back" href="/">Back to sign in <span aria-hidden="true">&rarr;</span></a>
      </header>
      <article className="legal-content">
        <span className="eyebrow">FINBANK360 · LEGAL</span>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        <p className="legal-updated">Last updated: December 8, 2026</p>
        <div className="legal-sections">{children}</div>
      </article>
      <footer className="legal-footer">
        <span>© {new Date().getFullYear()} finbank360. All rights reserved.</span>
        <span>Questions? <a href="mailto:support@finbank360.com">Contact support</a></span>
      </footer>
    </main>
  );
}
