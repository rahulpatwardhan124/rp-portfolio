// Nav.jsx — top navigation: RP mark, centered links, theme toggle, Resume CTA.
function Nav({ active = 'Home', onNavigate, theme, onToggleTheme }) {
  const items = ['Home', 'About', 'Experience', 'Tools', 'Contact'];
  return (
    <header className="rp-nav">
      <a href="#" className="rp-nav__brand" data-cursor onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('Home'); }}>
        <img src="assets/rp-logo.svg" alt="RP" width="40" />
      </a>
      <nav className="rp-nav__links">
        {items.map((it) => (
          <a key={it}
             href="#"
             data-cursor
             className={`rp-nav__link ${active === it ? 'is-active' : ''}`}
             onClick={(e) => { e.preventDefault(); onNavigate && onNavigate(it); }}>
            {it}
          </a>
        ))}
      </nav>
      <div className="rp-nav__end">
        <button
          className="rp-themebtn"
          data-cursor
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={onToggleTheme}
        >
          {theme === 'dark'
            ? <Icon name="sun"  size={16} />
            : <Icon name="moon" size={16} />}
        </button>
        <button className="btn btn-outline" data-cursor>
          Resume <Icon name="download" size={14} />
        </button>
      </div>
    </header>
  );
}
window.Nav = Nav;
