/* DigiPresence app — sidebar, topbar, login */
function Sidebar({ active, onNav }) {
  const { Avatar } = window.DigiPresenceDesignSystem_a1c841;
  const items = [
    { id: 'overview', label: 'Overview', icon: window.IconGrid },
    { id: 'content', label: 'Content', icon: window.IconCalendar },
    { id: 'analytics', label: 'Analytics', icon: window.IconChart },
    { id: 'audience', label: 'Audience', icon: window.IconUsers },
    { id: 'settings', label: 'Settings', icon: window.IconSettings },
  ];
  return (
    <aside style={{ width: 248, flex: 'none', background: 'var(--paper-bright)', borderRight: '1px solid var(--ink-100)', display: 'flex', flexDirection: 'column', padding: '20px 16px' }}>
      <div style={{ padding: '6px 10px 22px' }}>
        <img src="../../assets/logo-lockup.svg" height="22" alt="DigiPresence" />
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {items.map((it) => {
          const on = active === it.id;
          const I = it.icon;
          return (
            <button key={it.id} onClick={() => onNav(it.id)} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 'var(--radius-md)',
              border: 'none', cursor: 'pointer', textAlign: 'left', width: '100%',
              fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: on ? 600 : 400,
              background: on ? 'var(--accent-100)' : 'transparent',
              color: on ? 'var(--accent-600)' : 'var(--ink-700)',
              transition: 'background var(--dur-fast) var(--ease-out)',
            }}><I size={20} />{it.label}</button>
          );
        })}
      </nav>
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 11, padding: '12px 10px', borderTop: '1px solid var(--ink-100)' }}>
        <Avatar name="Asha Rao" tone="soft" size={36} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Asha Rao</div>
          <div style={{ fontSize: 12, color: 'var(--ink-500)' }}>Bloom Boutique</div>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ title }) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const { IconButton, Avatar } = DS;
  return (
    <div style={{ height: 64, flex: 'none', borderBottom: '1px solid var(--ink-100)', background: 'rgba(251,251,253,0.8)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', position: 'sticky', top: 0, zIndex: 10 }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, letterSpacing: '-0.02em', margin: 0 }}>{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <IconButton label="Search" variant="ghost"><window.IconSearch size={20} /></IconButton>
        <IconButton label="Notifications" variant="ghost"><window.IconBell size={20} /></IconButton>
        <Avatar name="Asha Rao" tone="soft" size={34} />
      </div>
    </div>
  );
}

function Login({ onLogin }) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const { Button, Input } = DS;
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--ink-50)', padding: 20 }}>
      <div style={{ width: 'min(400px,100%)', background: 'var(--paper-bright)', borderRadius: 'var(--radius-2xl)', padding: 38, boxShadow: 'var(--shadow-md)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
          <img src="../../assets/logo-stacked.svg" height="84" alt="DigiPresence" />
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 24, letterSpacing: '-0.02em', textAlign: 'center', margin: '0 0 4px' }}>Welcome back</h2>
        <p style={{ fontSize: 15, color: 'var(--ink-600)', textAlign: 'center', margin: '0 0 26px' }}>Sign in to your presence dashboard.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Input label="Email" placeholder="you@company.com" defaultValue="asha@bloomboutique.in" />
          <Input label="Password" type="password" defaultValue="password" />
          <Button fullWidth size="lg" onClick={onLogin}>Sign in</Button>
          <div style={{ textAlign: 'center' }}>
            <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 14, color: 'var(--accent-600)' }}>Forgot password?</a>
          </div>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { DPSidebar: Sidebar, DPTopbar: Topbar, DPLogin: Login });
