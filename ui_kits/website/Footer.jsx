/* DigiPresence marketing — CTA band, footer, start-a-project modal */
function CTA({ onStart }) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const { Button } = DS;
  return (
    <section style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 22px' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(36px,5.4vw,64px)', letterSpacing: '-0.03em', lineHeight: 1.05, margin: 0 }}>
          Ready to be<br />impossible to ignore?
        </h2>
        <p style={{ fontSize: 'clamp(18px,2.2vw,22px)', color: 'var(--ink-600)', maxWidth: 540, margin: '22px auto 0' }}>
          Tell us about your brand. We'll send back a plan within two working days.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 32, flexWrap: 'wrap' }}>
          <Button size="lg" onClick={onStart}>Start a project</Button>
          <Button size="lg" variant="secondary">Book a call</Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { h: 'Services', items: ['Web & Product', 'Social & Content', 'Talent & Consultancy', 'Paid Ads'] },
    { h: 'Company', items: ['Work', 'About', 'Careers', 'Contact'] },
    { h: 'Resources', items: ['Blog', 'Guides', 'Pricing', 'Support'] },
  ];
  return (
    <footer style={{ borderTop: '1px solid var(--ink-100)', background: 'var(--paper)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '52px 22px 40px', display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 28 }}>
        <div>
          <img src="../../assets/logo-lockup.svg" height="22" alt="DigiPresence" />
          <p style={{ fontSize: 14, color: 'var(--ink-500)', marginTop: 16, maxWidth: 240, lineHeight: 1.5 }}>
            The digital presence partner for ambitious small businesses. Based in India, working everywhere.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-900)', marginBottom: 14 }}>{c.h}</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
              {c.items.map((i) => (
                <li key={i}><a href="#" style={{ fontSize: 14, color: 'var(--ink-500)', textDecoration: 'none' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ink-900)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--ink-500)'}>{i}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ borderTop: '1px solid var(--ink-100)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '20px 22px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, fontSize: 13, color: 'var(--ink-500)' }}>
          <span>© 2026 DigiPresence. All rights reserved.</span>
          <span style={{ display: 'flex', gap: 22 }}>
            <a href="#" style={{ color: 'var(--ink-500)' }}>Privacy</a>
            <a href="#" style={{ color: 'var(--ink-500)' }}>Terms</a>
            <a href="#" style={{ color: 'var(--ink-500)' }}>Cookies</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function StartModal({ open, onClose }) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const { Button, Input } = DS;
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => { if (open) setSent(false); }, [open]);
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,0.4)',
      backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
      animation: 'dp-fade 0.25s ease',
    }}>
      <style>{`@keyframes dp-fade{from{opacity:0}to{opacity:1}} @keyframes dp-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: 'min(460px, 100%)', background: 'var(--paper-bright)', borderRadius: 'var(--radius-2xl)',
        padding: 32, boxShadow: 'var(--shadow-lg)', animation: 'dp-rise 0.3s cubic-bezier(0.16,1,0.3,1)',
      }}>
        {sent ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ width: 56, height: 56, borderRadius: 999, background: 'var(--success-bg)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
              <window.IconCheck size={28} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 24, margin: '0 0 8px' }}>You're in the queue.</h3>
            <p style={{ fontSize: 16, color: 'var(--ink-600)', margin: '0 0 24px' }}>We'll be in touch within two working days.</p>
            <Button fullWidth onClick={onClose}>Done</Button>
          </div>
        ) : (
          <React.Fragment>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 26, letterSpacing: '-0.02em', margin: '0 0 6px' }}>Start a project</h3>
            <p style={{ fontSize: 15, color: 'var(--ink-600)', margin: '0 0 22px' }}>A few details and we'll send back a plan.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Input label="Your name" placeholder="Asha Rao" />
              <Input label="Work email" placeholder="you@company.com" />
              <Input label="What do you need?" placeholder="Website + social management" />
              <Button fullWidth size="lg" onClick={() => setSent(true)}>Send request</Button>
            </div>
          </React.Fragment>
        )}
      </div>
    </div>
  );
}
Object.assign(window, { DPCTA: CTA, DPFooter: Footer, DPStartModal: StartModal });
