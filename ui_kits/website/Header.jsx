/* DigiPresence marketing — sticky translucent header */
function Header({ onNav, onStart }) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const { Button } = DS;
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const el = document.querySelector('[data-site-scroll]') || window;
    const onScroll = () => {
      const y = el === window ? window.scrollY : el.scrollTop;
      setScrolled(y > 8);
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Work', 'Services', 'Pricing', 'About'];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: scrolled ? 'rgba(251,251,253,0.8)' : 'rgba(251,251,253,0.6)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      borderBottom: `1px solid ${scrolled ? 'var(--ink-100)' : 'transparent'}`,
      transition: 'border-color var(--dur) var(--ease-out), background var(--dur) var(--ease-out)',
    }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto', height: 56, padding: '0 22px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <a href="#" onClick={(e) => { e.preventDefault(); onNav && onNav('home'); }} style={{ display: 'flex' }}>
          <img src="../../assets/logo-lockup.svg" height="22" alt="DigiPresence" />
        </a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
          {links.map((l) => (
            <a key={l} href="#" onClick={(e) => { e.preventDefault(); onNav && onNav(l.toLowerCase()); }}
              style={{ fontSize: 14, fontWeight: 400, color: 'var(--ink-700)', textDecoration: 'none' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ink-900)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--ink-700)'}>
              {l}
            </a>
          ))}
        </nav>
        <Button size="sm" onClick={onStart}>Get started</Button>
      </div>
    </header>
  );
}
Object.assign(window, { DPHeader: Header });
