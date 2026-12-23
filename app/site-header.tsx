/* eslint-disable @next/next/no-html-link-for-pages */
export default function SiteHeader({ current }: { current?: 'resume' | 'games' }) {
  return (
    <nav className="nav shell" aria-label="Main navigation">
      <a className="brand" href="/#top" aria-label="Nicholas Medland, home">Nicholas Medland</a>
      <div className="nav-links">
        <a href="/#work">Projects</a>
        <a href="/resume" aria-current={current === 'resume' ? 'page' : undefined}>Résumé</a>
        <a href="/games" aria-current={current === 'games' ? 'page' : undefined}>Games</a>
        <a className="nav-contact" href="mailto:npm3@sfu.ca">Say hi</a>
      </div>
    </nav>
  );
}
