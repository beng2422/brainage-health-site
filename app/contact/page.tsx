import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact — BrainAge Health',
  description: 'Get in touch with BrainAge Health. Located at 2811 Wilshire Blvd STE 777, Santa Monica, CA 90403.',
};

export default function ContactPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section style={{
        backgroundColor: '#111',
        padding: '100px 32px 80px',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px' }}>GET IN TOUCH</p>
        <h1 style={{
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: '800',
          color: '#fff',
          lineHeight: '1.1',
          letterSpacing: '-1.5px',
          maxWidth: '600px',
          margin: '0 auto 24px',
        }}>
          Contact Us
        </h1>
        <p style={{
          fontSize: '18px',
          color: 'rgba(255,255,255,0.6)',
          maxWidth: '480px',
          margin: '0 auto',
          lineHeight: '1.7',
        }}>
          Reach out to learn more about brain age assessments, research collaborations, or our products.
        </p>
      </section>

      {/* ── CONTACT GRID ─────────────────────────────────────────── */}
      <section style={{ padding: '80px 32px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'start' }}>

          {/* ── PlayVeo Embed ── */}
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#111', marginBottom: '8px', letterSpacing: '-0.3px' }}>Get in Touch</h2>
            <p style={{ fontSize: '15px', color: '#646464', lineHeight: '1.7', marginBottom: '32px' }}>
              Send us a message and our team will get back to you.
            </p>
            <div style={{
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid #e8e8e8',
              minHeight: '560px',
              backgroundColor: '#f9f9f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <iframe
                src="https://app.playveo.com/embed/brainage-health"
                style={{
                  width: '100%',
                  minHeight: '560px',
                  border: 'none',
                }}
                title="Contact form"
                loading="lazy"
              />
            </div>
          </div>

          {/* ── Contact Info ── */}
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#111', marginBottom: '8px', letterSpacing: '-0.3px' }}>Our Office</h2>
            <p style={{ fontSize: '15px', color: '#646464', lineHeight: '1.7', marginBottom: '40px' }}>
              We are located in Santa Monica, California.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {/* Address */}
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  backgroundColor: '#eaefff',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  flexShrink: 0,
                }}>📍</div>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', color: '#8D8D8D', marginBottom: '6px' }}>ADDRESS</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=2811+Wilshire+Blvd+STE+777+Santa+Monica+CA+90403"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '16px', color: '#111', lineHeight: '1.6', fontWeight: '500' }}
                  >
                    2811 Wilshire Blvd STE 777<br />
                    Santa Monica, CA 90403
                  </a>
                </div>
              </div>

              {/* Map embed */}
              <div style={{
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #e8e8e8',
                height: '280px',
              }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.0!2d-118.4752!3d34.0271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2ba8bfbb2c1c1%3A0x0!2s2811+Wilshire+Blvd+%23777%2C+Santa+Monica%2C+CA+90403!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office location"
                />
              </div>

              {/* Links */}
              <div style={{
                backgroundColor: '#f5f7ff',
                borderRadius: '16px',
                padding: '24px',
              }}>
                <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', color: '#8D8D8D', marginBottom: '16px' }}>RESOURCES</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <a href="mailto:info@losangelesbrain.com"
                    style={{ fontSize: '15px', color: '#0B56D9', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    ✉️ info@losangelesbrain.com →
                  </a>
                  <a href="https://neurovasa.com" target="_blank" rel="noopener noreferrer"
                    style={{ fontSize: '15px', color: '#0B56D9', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    💊 Neurovasa Supplement →
                  </a>
                  <a href="https://brainflowbook.com" target="_blank" rel="noopener noreferrer"
                    style={{ fontSize: '15px', color: '#0B56D9', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    📖 BrainFlow Book →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
