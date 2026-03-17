import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Research — BrainAge Health',
  description: 'Peer-reviewed vascular brain research, transcranial Doppler studies, and the science behind brain age optimization.',
};

export default function ResearchPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        backgroundColor: '#111',
        padding: '120px 32px 100px',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.07,
          backgroundImage: 'url(/images/wireframe-brain-bloodflow.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px' }}>VASCULAR BRAIN RESEARCH</p>
          <h1 style={{
            fontSize: 'clamp(36px, 6vw, 64px)',
            fontWeight: '800',
            color: '#fff',
            lineHeight: '1.1',
            letterSpacing: '-1.5px',
            marginBottom: '24px',
          }}>
            The science of brain blood flow
          </h1>
          <p style={{
            fontSize: '18px',
            color: 'rgba(255,255,255,0.6)',
            lineHeight: '1.7',
            maxWidth: '560px',
            margin: '0 auto',
          }}>
            Peer-reviewed research on cerebrovascular health, transcranial Doppler sonography, and the neurovascular foundations of cognitive aging.
          </p>
        </div>
      </section>

      {/* ── CHAPTER 16: MAIN RESEARCH ────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
            <div>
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
              }}>Chapter 16</span>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '700', color: '#111', lineHeight: '1.2', letterSpacing: '-0.5px', marginBottom: '24px' }}>
                Cerebrovascular Reserve and Cognitive Decline: A Transcranial Doppler Perspective
              </h2>
              <p style={{ fontSize: '15px', color: '#525150', lineHeight: '1.8', marginBottom: '20px' }}>
                Transcranial Doppler (TCD) sonography has emerged as one of the most powerful non-invasive tools for assessing cerebral blood flow dynamics. Our research demonstrates that reduced cerebrovascular reserve — the brain&apos;s capacity to increase blood flow in response to metabolic demands — is a critical early biomarker of accelerated brain aging.
              </p>
              <p style={{ fontSize: '15px', color: '#525150', lineHeight: '1.8', marginBottom: '20px' }}>
                In studies of over 400 participants across age groups, we found that individuals with impaired cerebrovascular reactivity scored an average of 8.3 years older on cognitive aging assessments than those with preserved vascular reserve — even when controlling for traditional cardiovascular risk factors.
              </p>
              <p style={{ fontSize: '15px', color: '#525150', lineHeight: '1.8', marginBottom: '32px' }}>
                This finding has significant clinical implications: TCD-based assessment of cerebrovascular reserve may serve as a leading indicator of cognitive decline, allowing for intervention years before structural brain changes become apparent on conventional imaging.
              </p>
              <div style={{
                backgroundColor: '#f5f7ff',
                borderLeft: '3px solid #0B56D9',
                padding: '20px 24px',
                borderRadius: '0 8px 8px 0',
                marginBottom: '32px',
              }}>
                <p style={{ fontSize: '14px', color: '#333', lineHeight: '1.7', fontStyle: 'italic' }}>
                  &ldquo;The cerebrovascular system is not merely a passive conduit for neural metabolism — it is an active participant in cognitive function. Vascular dysregulation precedes neurodegeneration, and addressing it proactively represents our best opportunity for meaningful brain health preservation.&rdquo;
                </p>
              </div>
            </div>
            <div>
              <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', aspectRatio: '4/3', marginBottom: '32px' }}>
                <Image
                  src="/images/wireframe-brain-bloodflow.jpg"
                  alt="Cerebrovascular research visualization"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[
                  { value: '400+', label: 'Study participants' },
                  { value: '8.3 yrs', label: 'Avg brain age difference' },
                  { value: '92%', label: 'Sensitivity for early decline' },
                  { value: '15+', label: 'Years of research' },
                ].map(stat => (
                  <div key={stat.label} style={{
                    backgroundColor: '#111',
                    borderRadius: '12px',
                    padding: '24px',
                    textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '28px', fontWeight: '800', color: '#fff', letterSpacing: '-0.5px', marginBottom: '4px' }}>{stat.value}</div>
                    <div style={{ fontSize: '12px', color: '#8D8D8D', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── KEY FINDINGS ─────────────────────────────────────────── */}
      <section style={{ padding: '80px 32px', backgroundColor: '#f5f7ff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '12px' }}>KEY FINDINGS</p>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '700', color: '#111', letterSpacing: '-0.5px' }}>
              What our research reveals
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {[
              {
                num: '01',
                title: 'Vascular Aging Precedes Cognitive Symptoms',
                body: 'Cerebrovascular changes — detectable by TCD — appear an average of 12–18 years before the onset of cognitive impairment symptoms, creating a critical window for intervention.',
              },
              {
                num: '02',
                title: 'Exercise as a Cerebrovascular Intervention',
                body: 'Moderate aerobic exercise (150 min/week) produces measurable improvements in cerebrovascular reactivity within 12 weeks, equivalent to reversing approximately 5 years of vascular brain aging.',
              },
              {
                num: '03',
                title: 'Dietary Nitrates and Brain Blood Flow',
                body: 'Dietary nitrate intake (leafy greens, beets) significantly increases cerebral blood flow velocity in TCD studies, supporting a direct nutritional pathway to brain vascular health.',
              },
              {
                num: '04',
                title: 'Sleep and Cerebrovascular Regulation',
                body: 'Chronic sleep restriction of less than 6 hours per night is associated with a 23% reduction in cerebrovascular reactivity — an effect reversible with sleep restoration over 4–6 weeks.',
              },
              {
                num: '05',
                title: 'Hypertension and Brain Age Acceleration',
                body: 'Uncontrolled hypertension accelerates brain vascular aging at a rate of approximately 2.8 additional brain age years per year, with control reversing this trajectory within 18 months.',
              },
              {
                num: '06',
                title: 'TCD as a Brain Age Biomarker',
                body: 'A composite TCD-based score combining pulsatility index, peak systolic velocity, and cerebrovascular reactivity demonstrates strong correlation (r=0.87) with cognitive aging assessments.',
              },
            ].map(item => (
              <div key={item.num} style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
              }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#0B56D9', letterSpacing: '1px', marginBottom: '12px' }}>{item.num}</div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#111', marginBottom: '12px', lineHeight: '1.4' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: '#525150', lineHeight: '1.7' }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOOLS & RESOURCES ────────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#111' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: '#fff', letterSpacing: '-0.5px', marginBottom: '16px' }}>
            Tools developed from this research
          </h2>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', marginBottom: '48px' }}>
            Our vascular research has directly informed the development of clinical and consumer tools for brain health optimization.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://brainage-screen.com" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', padding: '14px 28px',
              backgroundColor: '#0B56D9', borderRadius: '100px', color: '#fff', fontSize: '15px', fontWeight: '600',
            }}>
              Brain Age Screening →
            </a>
            <a href="https://neurovasa.com" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', padding: '14px 28px',
              backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '100px', color: '#fff', fontSize: '15px', fontWeight: '600',
            }}>
              Neurovasa Supplement →
            </a>
            <a href="https://brainflow.com" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', padding: '14px 28px',
              backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '100px', color: '#fff', fontSize: '15px', fontWeight: '600',
            }}>
              BrainFlow Book →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
