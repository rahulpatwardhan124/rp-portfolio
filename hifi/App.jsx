// App.jsx — composes the portfolio. Manages theme + tool modal + active nav.
function App() {
  const [active, setActive] = React.useState('Home');
  const [tool, setTool]     = React.useState(null);
  const [theme, setTheme]   = React.useState(() => {
    try { return localStorage.getItem('rp-theme') || 'dark'; }
    catch (e) { return 'dark'; }
  });

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('rp-theme', theme); } catch (e) {}
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 12;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const onNavigate = (item) => {
    setActive(item);
    const map = { Home: 'home', About: 'about', Experience: 'experience', Tools: 'tools', Contact: 'contact' };
    const id = map[item];
    if (id) scrollTo(id);
  };

  React.useEffect(() => {
    const sections = ['home', 'about', 'experience', 'tools', 'contact'];
    const labels   = { home: 'Home', about: 'About', experience: 'Experience', tools: 'Tools', contact: 'Contact' };
    const onScroll = () => {
      let cur = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) cur = id;
      }
      setActive(labels[cur] || 'Home');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Cursor />
      <Nav active={active} onNavigate={onNavigate} theme={theme} onToggleTheme={toggleTheme} />
      <Hero onPrimary={() => scrollTo('tools')} onSecondary={() => scrollTo('contact')} />
      <About />
      <Experience />
      <Tools onOpenTool={(t) => setTool(t)} onViewAll={() => scrollTo('tools')} />
      <Contact />
      <Footer />
      <ToolModal tool={tool} onClose={() => setTool(null)} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
