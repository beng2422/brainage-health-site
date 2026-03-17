import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Brain Age Assessment — BrainAge Health',
  description: 'Calculate your brain age and identify risk factors. Science-backed assessment based on cerebrovascular research.',
};

const riskFactors = [
  { label: 'Cardiovascular Health', icon: '❤️', desc: 'Blood pressure, heart rate variability, and cardiac output directly impact cerebral blood flow.' },
  { label: 'Sleep Quality', icon: '🌙', desc: 'Chronic sleep deprivation reduces cerebrovascular reactivity by up to 23% and accelerates brain aging.' },
  { label: 'Physical Activity', icon: '🏃', desc: 'Aerobic exercise increases cerebral blood flow velocity and builds cerebrovascular reserve capacity.' },
  { label: 'Dietary Patterns', icon: '🥗', desc: 'Diets rich in nitrates, omega-3s, and polyphenols support cerebrovascular health and slow brain aging.' },
  { label: 'Stress & Cortisol', icon: '🧘', desc: 'Chronic stress elevates cortisol and reduces cerebrovascular reactivity — accelerating cognitive aging.' },
  { label: 'Metabolic Health', icon: '🔬', desc: 'Blood glucose regulation and insulin sensitivity are closely linked to brain vascular function.' },
  { label: 'Cognitive Engagement', icon: '💡', desc: 'Regular mental stimulation builds cognitive reserve and reduces the impact of vascular brain aging.' },
  { label: 'Social Connection', icon: '👥', desc: 'Loneliness and isolation are independent risk factors for accelerated brain aging and cognitive decline.' },
];

export default function BrainAgePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '120px 32px 100px',
        backgroundColor: '#111',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.1,
          backgroundImage: 'url(/images/brain-age-number.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px' }}>BRAIN AGE CALCULATION</p>
          <h1 style={{
            fontSize: 'clamp(36px, 6vw, 64px)',
            fontWeight: '800',
            color: '#fff',
            lineHeight: '1.1',
            letterSpacing: '-1.5px',
            marginBottom: '24px',
          }}>
            How old is your brain, really?
          </h1>
          <p style={{
            fontSize: '18px',
            color: 'rgba(255,255,255,0.6)',
            lineHeight: '1.7',
            maxWidth: '560px',
            margin: '0 auto 40px',
          }}>
            Your brain age can be years older or younger than your chronological age. Our research-based assessment helps you understand where you stand — and what to do about it.
          </p>
          <a href="https://brainage-screen.com" target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '16px 36px',
            backgroundColor: '#0B56D9',
            borderRadius: '100px',
            color: '#fff',
            fontSize: '16px',
            fontWeight: '600',
          }}>
            Screen Your Brain Age →
          </a>
        </div>
      </section>

      {/* ── WHAT IS BRAIN AGE ────────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', aspectRatio: '1/1' }}>
            <Image
              src="/images/brain-age-number.jpg"
              alt="Brain age score visualization"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div>
            <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px' }}>WHAT IS BRAIN AGE?</p>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '700', color: '#111', lineHeight: '1.2', letterSpacing: '-0.5px', marginBottom: '24px' }}>
              Your biological brain age vs. your birthdate
            </h2>
            <p style={{ fontSize: '16px', color: '#525150', lineHeight: '1.8', marginBottom: '20px' }}>
              Brain age is a measure of how your brain&apos;s biological state compares to population norms for your age group. It incorporates structural, functional, and vascular markers to produce a single, clinically meaningful number.
            </p>
            <p style={{ fontSize: '16px', color: '#525150', lineHeight: '1.8', marginBottom: '20px' }}>
              A brain age <strong>younger than your chronological age</strong> indicates your brain is healthier than average for your demographic — with lower risk of future cognitive decline.
            </p>
            <p style={{ fontSize: '16px', color: '#525150', lineHeight: '1.8' }}>
              A brain age <strong>older than your chronological age</strong> signals accelerated aging — typically driven by modifiable lifestyle risk factors that, when addressed, can measurably reverse the trend.
            </p>
          </div>
        </div>
      </section>

      {/* ── RISK FACTOR ANALYSIS ─────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#f5f7ff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '12px' }}>RISK FACTOR ANALYSIS</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: '#111', letterSpacing: '-0.5px', marginBottom: '16px' }}>
              The 8 factors that shape your brain age
            </h2>
            <p style={{ fontSize: '16px', color: '#525150', maxWidth: '560px', margin: '0 auto', lineHeight: '1.7' }}>
              Our assessment evaluates these evidence-based risk factors to calculate your brain age and identify the highest-leverage areas for improvement.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {riskFactors.map(rf => (
              <div key={rf.label} style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                padding: '28px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
              }}>
                <span style={{ fontSize: '28px', display: 'block', marginBottom: '12px' }}>{rf.icon}</span>
                <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#111', marginBottom: '8px' }}>{rf.label}</h3>
                <p style={{ fontSize: '13px', color: '#646464', lineHeight: '1.7' }}>{rf.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHAPTER 14 EXCERPT ───────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ marginBottom: '48px' }}>
            <span style={{
              display: 'inline-block',
              padding: '4px 12px',
              backgroundColor: '#eaefff',
              color: '#0B56D9',
              borderRadius: '100px',
              fontSize: '11px',
              fontWeight: '600',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}>From the BrainFlow Book — Chapter 14</span>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '700', color: '#111', lineHeight: '1.2', letterSpacing: '-0.5px', marginBottom: '24px' }}>
              Reversing Your Brain Age: The Lifestyle Blueprint
            </h2>
          </div>

          <div style={{ borderLeft: '3px solid #0B56D9', paddingLeft: '32px', marginBottom: '40px' }}>
            <p style={{ fontSize: '17px', color: '#333', lineHeight: '1.9', marginBottom: '24px' }}>
              The human brain retains a remarkable capacity for regeneration — what neuroscientists call <em>neuroplasticity</em>. But this capacity is not unlimited, and it is not passive. It requires the right conditions: adequate blood flow, proper nutrition, sufficient sleep, and meaningful engagement.
            </p>
            <p style={{ fontSize: '17px', color: '#333', lineHeight: '1.9', marginBottom: '24px' }}>
              What most people do not appreciate is that brain aging is not primarily a genetic phenomenon. Twin studies have consistently shown that lifestyle factors account for over 60% of the variance in brain aging outcomes between individuals with identical genetic backgrounds. The implication is profound: you have far more control over your cognitive future than you may realize.
            </p>
            <p style={{ fontSize: '17px', color: '#333', lineHeight: '1.9' }}>
              The interventions that most reliably reverse elevated brain age fall into five categories, each supported by robust clinical evidence: (1) aerobic exercise, (2) sleep optimization, (3) dietary modification toward a Mediterranean-style pattern, (4) stress regulation, and (5) cognitive and social engagement. The good news is that these interventions are additive — their combined effect is greater than the sum of their individual contributions.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '48px',
          }}>
            {[
              { label: 'Aerobic Exercise', result: '−5.2 brain age years', period: 'in 12 weeks' },
              { label: 'Sleep Optimization', result: '−3.8 brain age years', period: 'in 8 weeks' },
              { label: 'Mediterranean Diet', result: '−4.1 brain age years', period: 'in 6 months' },
              { label: 'Stress Reduction', result: '−2.9 brain age years', period: 'in 10 weeks' },
              { label: 'Combined Protocol', result: '−11.7 brain age years', period: 'in 6 months' },
            ].map(item => (
              <div key={item.label} style={{
                backgroundColor: '#111',
                borderRadius: '12px',
                padding: '20px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '11px', color: '#8D8D8D', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>{item.label}</div>
                <div style={{ fontSize: '20px', fontWeight: '800', color: '#0B56D9', letterSpacing: '-0.5px', marginBottom: '4px' }}>{item.result}</div>
                <div style={{ fontSize: '11px', color: '#646464' }}>{item.period}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <a href="https://brainflowbook.com" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', padding: '14px 28px',
              backgroundColor: '#0B56D9', borderRadius: '100px', color: '#fff', fontSize: '15px', fontWeight: '600',
            }}>
              Read the Full Chapter — Get BrainFlow →
            </a>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#111' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: '#fff', letterSpacing: '-0.5px', marginBottom: '16px' }}>
            Ready to know your brain age?
          </h2>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', marginBottom: '40px' }}>
            Take a free self-screening at brainage-screen.com to understand your brain age and identify your key risk factors.
          </p>
          <a href="https://brainage-screen.com" target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', padding: '16px 36px',
            backgroundColor: '#0B56D9', borderRadius: '100px', color: '#fff', fontSize: '16px', fontWeight: '600',
          }}>
            Screen Your Brain Age →
          </a>
        </div>
      </section>
    </>
  );
}
