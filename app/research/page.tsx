import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Research — BrainAge Health',
  description: 'Our current research on microvascular therapy and cognition — advancing the BrainFlow framework from theory into testable clinical reality.',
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
          <span style={{
            display: 'inline-block',
            padding: '4px 14px',
            backgroundColor: 'rgba(11,86,217,0.25)',
            border: '1px solid rgba(11,86,217,0.4)',
            borderRadius: '100px',
            fontSize: '12px',
            fontWeight: '600',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            color: '#7aabff',
            marginBottom: '20px',
          }}>Bonus Chapter 16</span>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: '800',
            color: '#fff',
            lineHeight: '1.1',
            letterSpacing: '-1.5px',
            marginBottom: '24px',
          }}>
            Advancing BrainFlow — Our Current Research on Microvascular Therapy and Cognition
          </h1>
          <p style={{
            fontSize: '18px',
            color: 'rgba(255,255,255,0.6)',
            lineHeight: '1.7',
            maxWidth: '600px',
            margin: '0 auto',
          }}>
            From clinical observation to randomized controlled trial — investigating whether improving microvascular function can measurably enhance brain blood flow and cognitive performance.
          </p>
        </div>
      </section>

      {/* ── FROM OBSERVATION TO INVESTIGATION ───────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px' }}>FROM OBSERVATION TO INVESTIGATION</p>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '700', color: '#111', lineHeight: '1.2', letterSpacing: '-0.5px', marginBottom: '24px' }}>
              The gap between understanding and treatment
            </h2>
            <p style={{ fontSize: '16px', color: '#525150', lineHeight: '1.8', marginBottom: '20px' }}>
              Throughout clinical practice, a recurring pattern emerges: patients with cognitive symptoms that do not fit neatly into classic Alzheimer&apos;s disease, but instead show signs of vascular or microvascular dysfunction. Their MRIs reveal white matter hyperintensities rather than focal hippocampal atrophy. Their symptoms fluctuate — worsening with stress, poor sleep, illness, or uncontrolled blood pressure.
            </p>
            <p style={{ fontSize: '16px', color: '#525150', lineHeight: '1.8', marginBottom: '20px' }}>
              For years, this left a sense of therapeutic frustration. We could describe the problem — impaired blood flow at the microvascular level — but had few tools to actively target it. That gap between understanding and treatment is what ultimately led to our current research program.
            </p>
            <p style={{ fontSize: '16px', color: '#525150', lineHeight: '1.8' }}>
              This research evaluates whether a medication that improves microvascular function — tadalafil — can measurably enhance cerebral blood flow (CBF) and cognitive performance in patients with suspected vascular brain disease.
            </p>
          </div>
          <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', aspectRatio: '4/3' }}>
            <Image
              src="/images/wireframe-brain-bloodflow.jpg"
              alt="Cerebrovascular research"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* ── WHY MICROVASCULAR ────────────────────────────────────── */}
      <section style={{ padding: '80px 32px', backgroundColor: '#f5f7ff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'start' }}>
            <div>
              <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px' }}>THE CORE QUESTION</p>
              <h2 style={{ fontSize: 'clamp(22px, 2.5vw, 32px)', fontWeight: '700', color: '#111', lineHeight: '1.2', letterSpacing: '-0.3px', marginBottom: '20px' }}>
                Why focus on microvascular function?
              </h2>
              <p style={{ fontSize: '15px', color: '#525150', lineHeight: '1.8', marginBottom: '20px' }}>
                The brain&apos;s smallest blood vessels regulate moment-to-moment delivery of oxygen and glucose to neurons. When these vessels lose their ability to dilate and constrict appropriately — a process known as impaired vascular reactivity — cognition suffers.
              </p>
              <p style={{ fontSize: '15px', color: '#0B56D9', fontWeight: '600', lineHeight: '1.7', marginBottom: '16px' }}>
                Most current dementia treatments focus on protein accumulation, not blood flow. Our research asks a different question:
              </p>
              <div style={{
                backgroundColor: '#111',
                borderRadius: '16px',
                padding: '28px',
              }}>
                <p style={{ fontSize: '17px', color: '#fff', fontStyle: 'italic', lineHeight: '1.7', margin: 0 }}>
                  &ldquo;What if improving microvascular function could improve brain performance — even in the absence of amyloid-targeting therapy?&rdquo;
                </p>
              </div>
            </div>
            <div>
              <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '20px' }}>MICROVASCULAR DYSFUNCTION IS LINKED TO</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'White matter hyperintensities on MRI',
                  'Slowed processing speed and executive dysfunction',
                  'Fluctuating attention and memory',
                  'Increased long-term risk of dementia',
                ].map(item => (
                  <div key={item} style={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#0B56D9', flexShrink: 0 }} />
                    <span style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY TADALAFIL ────────────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '12px' }}>THE INTERVENTION</p>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '700', color: '#111', letterSpacing: '-0.5px', marginBottom: '16px' }}>
              Why Tadalafil?
            </h2>
            <p style={{ fontSize: '16px', color: '#525150', maxWidth: '620px', margin: '0 auto', lineHeight: '1.7' }}>
              Tadalafil is a PDE5 inhibitor — a class of medications originally developed to treat vascular disease — that targets the same NO-mediated vasodilation mechanism central to healthy microvascular function.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '48px' }}>
            {[
              { num: '01', title: 'Improves endothelial responsiveness', desc: 'Targets the vascular endothelium directly, restoring the capacity for dynamic blood flow regulation.' },
              { num: '02', title: 'Long half-life', desc: 'Allows steady, sustained vascular effects rather than short-term spikes in perfusion.' },
              { num: '03', title: 'FDA-approved safety profile', desc: 'Well-characterized from decades of clinical use, reducing unknowns in a neurologic population.' },
              { num: '04', title: 'Neurovascular alignment', desc: 'Does not target amyloid or tau — instead targets the vascular system that sustains neuronal function, directly aligned with the BrainFlow framework.' },
            ].map(item => (
              <div key={item.num} style={{
                backgroundColor: '#f9f9f9',
                borderRadius: '16px',
                padding: '28px',
              }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#0B56D9', letterSpacing: '1px', marginBottom: '12px' }}>{item.num}</div>
                <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#111', marginBottom: '10px', lineHeight: '1.4' }}>{item.title}</h3>
                <p style={{ fontSize: '13px', color: '#646464', lineHeight: '1.7' }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div style={{
            backgroundColor: '#f5f7ff',
            borderLeft: '3px solid #0B56D9',
            padding: '20px 28px',
            borderRadius: '0 12px 12px 0',
          }}>
            <p style={{ fontSize: '14px', color: '#333', lineHeight: '1.7', margin: 0 }}>
              <strong>Important:</strong> Tadalafil is not currently approved for the treatment of cognitive impairment or dementia. No conclusions should be drawn until rigorous data analysis is complete. This research is ongoing.
            </p>
          </div>
        </div>
      </section>

      {/* ── STUDY DESIGN ─────────────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#111' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
            <div>
              <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#7aabff', marginBottom: '16px' }}>STUDY DESIGN</p>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '700', color: '#fff', lineHeight: '1.2', letterSpacing: '-0.5px', marginBottom: '24px' }}>
                Who we enroll & how the trial works
              </h2>
              <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', marginBottom: '24px' }}>
                Our research program enrolls adults whose profile reflects the patients most commonly seen in real-world neurology clinics — individuals whose symptoms are significant, but whose diagnoses are often ambiguous.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  'Cognitive complaints (memory, attention, processing speed, or executive function)',
                  'Neuroimaging findings suggestive of vascular or microvascular disease',
                  'No clear diagnosis of early-onset genetic Alzheimer\'s disease',
                  'Preserved or only mildly reduced hippocampal volume',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#0B56D9', flexShrink: 0, marginTop: '7px' }} />
                    <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.6' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#7aabff', marginBottom: '20px' }}>OUTCOMES WE MEASURE</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  { label: 'CBF velocity & reactivity', desc: 'Changes in cerebral blood flow measured non-invasively' },
                  { label: 'Cognitive performance', desc: 'Standardized testing at baseline and follow-up' },
                  { label: 'Cognitive variability', desc: 'Stability or improvement in day-to-day fluctuations' },
                  { label: 'Safety & tolerability', desc: 'Careful monitoring in a neurologic population' },
                ].map(item => (
                  <div key={item.label} style={{
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    borderRadius: '12px',
                    padding: '20px',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}>
                    <p style={{ fontSize: '14px', fontWeight: '700', color: '#fff', marginBottom: '4px' }}>{item.label}</p>
                    <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY IT MATTERS ───────────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px', textAlign: 'center' }}>WHY THIS MATTERS</p>
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '700', color: '#111', lineHeight: '1.2', letterSpacing: '-0.5px', marginBottom: '32px', textAlign: 'center' }}>
            Intervening at the level of vascular function — before late-stage pathology sets in
          </h2>
          <p style={{ fontSize: '17px', color: '#525150', lineHeight: '1.9', marginBottom: '24px' }}>
            If our hypothesis proves correct, it would represent a meaningful shift in how we approach cognitive aging and dementia risk. Rather than focusing exclusively on late-stage pathology, we may be able to intervene earlier — at the level of vascular function — when the brain still has reserve and adaptability.
          </p>
          <p style={{ fontSize: '17px', color: '#525150', lineHeight: '1.9', marginBottom: '48px' }}>
            This work reflects a broader evolution in brain health science: a growing recognition that blood flow is not secondary to cognition, but foundational to it. As we continue to explore exercise, vascular control, supplements, and medications that support the microvasculature, the goal is not to find a single miracle therapy, but to build layered, rational strategies that help patients maintain clarity, independence, and quality of life.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '60px' }}>
            {[
              { label: 'Better daily functioning', icon: '🧠' },
              { label: 'Reduced cognitive fluctuations', icon: '📉' },
              { label: 'Slower progression of vascular cognitive impairment', icon: '🛡️' },
            ].map(item => (
              <div key={item.label} style={{
                backgroundColor: '#f5f7ff',
                borderRadius: '16px',
                padding: '28px 24px',
                textAlign: 'center',
              }}>
                <span style={{ fontSize: '32px', display: 'block', marginBottom: '12px' }}>{item.icon}</span>
                <p style={{ fontSize: '14px', fontWeight: '600', color: '#111', lineHeight: '1.5', margin: 0 }}>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTICIPATION SIDEBAR ─────────────────────────────────── */}
      <section style={{ padding: '80px 32px', backgroundColor: '#f5f7ff' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '24px',
            padding: '56px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
          }}>
            <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '12px' }}>RESEARCH PARTICIPATION</p>
            <h2 style={{ fontSize: 'clamp(22px, 2.5vw, 32px)', fontWeight: '700', color: '#111', lineHeight: '1.2', letterSpacing: '-0.3px', marginBottom: '20px' }}>
              Considering participation in microvascular brain research?
            </h2>
            <p style={{ fontSize: '15px', color: '#525150', lineHeight: '1.8', marginBottom: '32px' }}>
              Clinical research plays a critical role in advancing our understanding of brain health. Participation is always voluntary and should be undertaken thoughtfully. You may be a potential candidate if you have cognitive symptoms such as memory lapses or slowed thinking, white matter changes or small-vessel disease on MRI, and are interested in a proactive, science-based approach to brain health.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
              <div>
                <p style={{ fontSize: '13px', fontWeight: '700', color: '#111', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '12px' }}>What participation involves</p>
                {[
                  'Detailed neurological evaluation',
                  'Cognitive testing at baseline and follow-up',
                  'Brain blood flow assessments',
                  'Study medication or comparison condition',
                  'Regular safety monitoring',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#0B56D9', flexShrink: 0, marginTop: '6px' }} />
                    <span style={{ fontSize: '14px', color: '#525150', lineHeight: '1.6' }}>{item}</span>
                  </div>
                ))}
              </div>
              <div>
                <p style={{ fontSize: '13px', fontWeight: '700', color: '#111', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '12px' }}>Important to understand</p>
                {[
                  'Studies are designed to answer questions, not guarantee benefit',
                  'Some participants may receive a placebo',
                  'You may withdraw at any time, for any reason',
                  'Routine medical care should continue independently',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#0B56D9', flexShrink: 0, marginTop: '6px' }} />
                    <span style={{ fontSize: '14px', color: '#525150', lineHeight: '1.6' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/contact" style={{
              display: 'inline-flex', alignItems: 'center', padding: '14px 28px',
              backgroundColor: '#0B56D9', borderRadius: '100px', color: '#fff', fontSize: '15px', fontWeight: '600',
            }}>
              Get in Touch About Research →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section style={{ padding: '100px 32px', backgroundColor: '#111' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '700', color: '#fff', letterSpacing: '-0.5px', marginBottom: '16px' }}>
            Explore the tools built from this research
          </h2>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', marginBottom: '40px' }}>
            Our vascular research directly informs the BrainFlow book, the Neurovasa supplement, and the Brain Age screening tool.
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
