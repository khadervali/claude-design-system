/* DigiPresence app — Overview & Content screens */
function StatCard({ value, label, delta, trend, accent }) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const { Card, Stat } = DS;
  return <Card variant="default" style={{ borderRadius: 'var(--radius-xl)' }}><Stat value={value} label={label} delta={delta} trend={trend} accent={accent} /></Card>;
}

function PresenceScore() {
  const score = 82;
  const r = 64, c = 2 * Math.PI * r, off = c * (1 - score / 100);
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const { Card, Badge } = DS;
  return (
    <Card variant="inverse" style={{ borderRadius: 'var(--radius-2xl)', display: 'flex', gap: 28, alignItems: 'center' }}>
      <div style={{ position: 'relative', width: 160, height: 160, flex: 'none' }}>
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="12" />
          <circle cx="80" cy="80" r={r} fill="none" stroke="var(--accent-400)" strokeWidth="12" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 44, color: '#fff', lineHeight: 1 }}>{score}</span>
          <span style={{ fontSize: 12, color: '#a1a1a6' }}>/ 100</span>
        </div>
      </div>
      <div>
        <Badge tone="success" dot>Up 6 this month</Badge>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 24, color: '#fff', margin: '14px 0 8px', letterSpacing: '-0.02em' }}>Your presence score</h3>
        <p style={{ fontSize: 15, color: '#d2d2d7', margin: 0, maxWidth: 360, lineHeight: 1.5 }}>
          A blend of web traffic, social engagement and review velocity. You're outperforming 78% of local businesses.
        </p>
      </div>
    </Card>
  );
}

function Activity() {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const { Card } = DS;
  const rows = [
    { icon: window.IconImage, c: 'var(--accent-500)', t: 'New post published to Instagram', s: '2h ago · 1,204 reached' },
    { icon: window.IconHeart, c: 'var(--danger)', t: 'Reel passed 5k views', s: '5h ago · "Spring drop"' },
    { icon: window.IconMessage, c: 'var(--success)', t: '3 new DMs need a reply', s: 'Today · Community' },
    { icon: window.IconGlobe, c: 'var(--ink-700)', t: 'Website traffic up 18%', s: 'This week · 2,890 visits' },
  ];
  return (
    <Card variant="default" style={{ borderRadius: 'var(--radius-xl)', padding: 0 }}>
      <div style={{ padding: '18px 22px', borderBottom: '1px solid var(--ink-100)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18 }}>Recent activity</div>
      <div>
        {rows.map((row, i) => {
          const I = row.icon;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 22px', borderBottom: i < rows.length - 1 ? '1px solid var(--ink-50)' : 'none' }}>
              <span style={{ width: 38, height: 38, borderRadius: 12, flex: 'none', background: 'var(--ink-50)', color: row.c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><I size={19} /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink-900)' }}>{row.t}</div>
                <div style={{ fontSize: 13, color: 'var(--ink-500)' }}>{row.s}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function Overview() {
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <div style={{ fontSize: 15, color: 'var(--ink-500)' }}>Good morning, Asha</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 30, letterSpacing: '-0.025em', margin: '4px 0 0' }}>Here's how Bloom Boutique is showing up.</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <StatCard value="48.2k" label="Total reach" delta="12%" trend="up" />
        <StatCard value="3.9k" label="New followers" delta="8%" trend="up" accent="var(--accent-500)" />
        <StatCard value="2,890" label="Website visits" delta="18%" trend="up" />
        <StatCard value="4.9" label="Avg. rating" delta="0.2" trend="up" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 22 }}>
        <PresenceScore />
        <Activity />
      </div>
    </div>
  );
}

function Content() {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const { Card, Badge, Button, Tag } = DS;
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const posts = {
    Mon: [{ p: 'IG', c: 'var(--accent-500)', t: 'Spring lookbook' }],
    Tue: [{ p: 'FB', c: 'var(--accent-700)', t: 'Customer story' }],
    Thu: [{ p: 'IG', c: 'var(--accent-500)', t: 'Reel: behind the scenes' }, { p: 'Ads', c: 'var(--warning)', t: 'Boost top post' }],
    Fri: [{ p: 'IG', c: 'var(--accent-500)', t: 'Weekend offer' }],
    Sat: [{ p: 'WA', c: 'var(--success)', t: 'Broadcast: new arrivals' }],
  };
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <Tag active>This week</Tag><Tag>All platforms</Tag>
        </div>
        <Button size="sm" iconLeft={<window.IconSparkle size={16} />}>Plan a post</Button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 12 }}>
        {days.map((d) => (
          <Card key={d} variant="panel" style={{ minHeight: 200, padding: 12, borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-500)' }}>{d}</div>
            {(posts[d] || []).map((post, i) => (
              <div key={i} style={{ background: 'var(--paper-bright)', borderRadius: 12, padding: 10, boxShadow: 'var(--shadow-xs)' }}>
                <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, color: '#fff', background: post.c, borderRadius: 6, padding: '2px 7px', marginBottom: 7 }}>{post.p}</span>
                <div style={{ fontSize: 13, color: 'var(--ink-800)', lineHeight: 1.35 }}>{post.t}</div>
              </div>
            ))}
          </Card>
        ))}
      </div>
    </div>
  );
}
Object.assign(window, { DPOverview: Overview, DPContent: Content });
