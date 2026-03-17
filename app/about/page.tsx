import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — BrainAge Health',
  description: 'Learn about BrainAge Health\'s mission to research brain health and develop proactive strategies to improve brain age.',
};

export default function AboutPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section style={{
        backgroundColor: '#111',
        padding: '100px 32px 80px',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px' }}>OUR STORY</p>
        <h1 style={{
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: '800',
          color: '#fff',
          lineHeight: '1.1',
          letterSpacing: '-1.5px',
          maxWidth: '700px',
          margin: '0 auto 24px',
        }}>
          About BrainAge Health
        </h1>
        <p style={{
          fontSize: '18px',
          color: 'rgba(255,255,255,0.6)',
          maxWidth: '560px',
          margin: '0 auto',
          lineHeight: '1.7',
        }}>
          Researching the science of brain health — and developing practical, proactive ways for everyone to benefit from it.
        </p>
      </section>

      {/* ── MISSION ──────────────────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px' }}>WHO WE ARE</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: '#111', lineHeight: '1.2', letterSpacing: '-0.5px', marginBottom: '24px' }}>
              Dedicated to proactive brain health research
            </h2>
            <p style={{ fontSize: '16px', color: '#525150', lineHeight: '1.8', marginBottom: '20px' }}>
              At BrainAge Health, we have spent years researching the factors that drive brain aging — and more importantly, the lifestyle interventions that can slow, stop, or even reverse it.
            </p>
            <p style={{ fontSize: '16px', color: '#525150', lineHeight: '1.8', marginBottom: '20px' }}>
              Our work sits at the intersection of neurovascular research, clinical practice, and everyday wellness. We believe that the most powerful tool for maintaining a healthy brain is knowledge — paired with actionable strategies you can implement today.
            </p>
            <p style={{ fontSize: '16px', color: '#525150', lineHeight: '1.8' }}>
              What sets us apart is our focus on <strong>brain age</strong> — a measurable biological marker that reflects the true health of your brain, separate from how old you are chronologically. We have developed tools, research, and educational resources to help individuals and clinicians track and improve this critical metric.
            </p>
          </div>
          <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', aspectRatio: '4/3' }}>
            <Image
              src="/images/wireframe-brain-bloodflow.jpg"
              alt="Brain vasculature research"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* ── WHAT WE'VE DEVELOPED ─────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#f5f7ff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '12px' }}>OUR WORK</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: '#111', letterSpacing: '-0.5px' }}>
              What we&apos;ve built
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {[
              {
                icon: '📖',
                title: 'The BrainFlow Book',
                desc: 'An evidence-based guide to brain blood flow and cognitive vitality. Written for both clinicians and curious individuals who want to understand the neurovascular foundations of brain health.',
                link: 'https://brainflowbook.com',
                linkLabel: 'Get the book →',
                external: true,
              },
              {
                icon: '🔬',
                title: 'Vascular Research',
                desc: 'Over a decade of peer-reviewed research on transcranial Doppler sonography, cerebrovascular reactivity, and the relationship between blood flow and cognitive aging.',
                link: '/research',
                linkLabel: 'View research →',
                external: false,
              },
              {
                icon: '🧠',
                title: 'Brain Age Screening',
                desc: 'A clinically-informed risk factor analysis tool that calculates your current brain age and identifies the lifestyle factors most affecting your brain health trajectory.',
                link: 'https://brainage-screen.com',
                linkLabel: 'Screen your brain age →',
                external: true,
              },
              {
                icon: '💊',
                title: 'Neurovasa Supplement',
                desc: 'A research-formulated nutritional supplement designed to support cerebrovascular health, developed from our clinical research into brain blood flow optimization.',
                link: 'https://neurovasa.com',
                linkLabel: 'Learn about Neurovasa →',
                external: true,
              },
            ].map((item) => (
              <div key={item.title} style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                padding: '36px',
                boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
              }}>
                <span style={{ fontSize: '32px', display: 'block', marginBottom: '16px' }}>{item.icon}</span>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111', marginBottom: '12px', letterSpacing: '-0.2px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: '#525150', lineHeight: '1.7', marginBottom: '20px' }}>{item.desc}</p>
                {item.external ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '13px', fontWeight: '600', color: '#0B56D9' }}>{item.linkLabel}</a>
                ) : (
                  <Link href={item.link} style={{ fontSize: '13px', fontWeight: '600', color: '#0B56D9' }}>{item.linkLabel}</Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPROACH ─────────────────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#111' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px' }}>OUR APPROACH</p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: '#fff', lineHeight: '1.2', letterSpacing: '-0.5px', marginBottom: '32px' }}>
            Prevention first. Science always.
          </h2>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', marginBottom: '20px' }}>
            The conventional medical system addresses brain disease after it has already taken hold. We take the opposite approach — using neurovascular science to identify risk factors early and deploy evidence-based lifestyle interventions before symptoms appear.
          </p>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', marginBottom: '40px' }}>
            Whether you are a healthcare provider looking for clinical tools, or an individual who wants to understand your own brain health trajectory, our research and resources are designed for you.
          </p>
          <a href="https://brainage-screen.com" target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '14px 32px',
            backgroundColor: '#0B56D9',
            borderRadius: '100px',
            color: '#fff',
            fontSize: '15px',
            fontWeight: '600',
          }}>
            Screen Your Brain Age →
          </a>
        </div>
      </section>
    </>
  );
}
