import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#111111',
      color: '#fff',
      padding: '60px 32px 32px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '48px',
          marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <Link href="/" style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#fff',
              letterSpacing: '-0.3px',
              display: 'block',
              marginBottom: '12px',
            }}>
              BrainAge Health
            </Link>
            <p style={{ color: '#8D8D8D', fontSize: '14px', lineHeight: '1.7' }}>
              Researching brain health and developing proactive, science-backed ways to optimize your brain age.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', color: '#8D8D8D', marginBottom: '16px' }}>Navigation</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'Home', href: '/' },
                { label: 'BrainAge', href: '/brainage' },
                { label: 'Research', href: '/research' },
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact', href: '/contact' },
              ].map(link => (
                <Link key={link.href} href={link.href} style={{ color: '#e0dfdf', fontSize: '14px', transition: 'color 0.2s' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', color: '#8D8D8D', marginBottom: '16px' }}>Resources</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="https://neurovasa.com" target="_blank" rel="noopener noreferrer" style={{ color: '#e0dfdf', fontSize: '14px' }}>Neurovasa Supplement</a>
              <a href="https://brainflowbook.com" target="_blank" rel="noopener noreferrer" style={{ color: '#e0dfdf', fontSize: '14px' }}>BrainFlow Book</a>
              <Link href="/research" style={{ color: '#e0dfdf', fontSize: '14px' }}>Vascular Research</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', color: '#8D8D8D', marginBottom: '16px' }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a
                href="https://www.google.com/maps/search/?api=1&query=2811+Wilshire+Blvd+STE+777+Santa+Monica+CA+90403"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#e0dfdf', fontSize: '14px', lineHeight: '1.6' }}
              >
                2811 Wilshire Blvd STE 777<br />
                Santa Monica, CA 90403
              </a>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid #333',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{ color: '#646464', fontSize: '13px' }}>
            © {new Date().getFullYear()} BrainAge Health. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link href="/privacy-policy" style={{ color: '#646464', fontSize: '13px' }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: '#646464', fontSize: '13px' }}>Terms & Conditions</Link>
            <Link href="/accessibility" style={{ color: '#646464', fontSize: '13px' }}>Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
