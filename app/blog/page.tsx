import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Brain Health Blog — BrainAge Health',
  description: 'Insights from the BrainFlow book — science-backed articles on brain health, cognitive aging, and vascular research.',
};

export default function BlogPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section style={{
        backgroundColor: '#111',
        padding: '100px 32px 80px',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '16px' }}>FROM THE BRAINFLOW BOOK</p>
        <h1 style={{
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: '800',
          color: '#fff',
          lineHeight: '1.1',
          letterSpacing: '-1.5px',
          maxWidth: '700px',
          margin: '0 auto 24px',
        }}>
          Brain Health Insights
        </h1>
        <p style={{
          fontSize: '18px',
          color: 'rgba(255,255,255,0.6)',
          maxWidth: '500px',
          margin: '0 auto',
          lineHeight: '1.7',
        }}>
          Evidence-based articles drawn from our research and the BrainFlow book.
        </p>
      </section>

      {/* ── FEATURED POST ────────────────────────────────────────── */}
      <section style={{ padding: '80px 32px 0', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '64px',
            alignItems: 'center',
            backgroundColor: '#f5f7ff',
            borderRadius: '24px',
            overflow: 'hidden',
            padding: '64px',
          }}>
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
              }}>Featured — Chapter 14</span>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '700', color: '#111', lineHeight: '1.2', letterSpacing: '-0.5px', marginBottom: '20px' }}>
                Blood Flow is the Foundation of Brain Health
              </h2>
              <p style={{ fontSize: '16px', color: '#525150', lineHeight: '1.8', marginBottom: '32px' }}>
                Every cognitive function — from memory recall to creative problem-solving — depends on the brain receiving adequate blood flow. When cerebral circulation is compromised, even modestly, the effects ripple across every domain of mental performance. Here is what the latest research reveals about the cerebrovascular basis of brain health.
              </p>
              <Link href="/blog/blood-flow-brain-health" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '12px 24px', backgroundColor: '#0B56D9',
                borderRadius: '100px', color: '#fff', fontSize: '14px', fontWeight: '600',
              }}>
                Read the full article →
              </Link>
            </div>
            <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', aspectRatio: '4/3' }}>
              <Image
                src="/images/wireframe-brain-bloodflow.jpg"
                alt="Brain blood flow"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── ALL POSTS ────────────────────────────────────────────── */}
      <section style={{ padding: '80px 32px 100px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#111', marginBottom: '40px', letterSpacing: '-0.2px' }}>All Articles</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            {posts.map(post => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const posts = [
  {
    slug: 'blood-flow-brain-health',
    tag: 'Brain Health',
    chapter: 'Chapter 14',
    title: 'Blood Flow is the Foundation of Brain Health',
    excerpt: 'Every cognitive function depends on the brain receiving adequate blood flow. When cerebral circulation is compromised, even modestly, the effects ripple across every domain of mental performance.',
    readTime: '8 min read',
  },
  {
    slug: 'connection-between-blood-flow-and-brain-aging',
    tag: 'Vascular Research',
    chapter: 'Chapter 16',
    title: 'The Connection Between Blood Flow and Brain Aging',
    excerpt: 'Transcranial Doppler studies reveal that cerebrovascular reserve — the brain\'s capacity to increase blood flow — is a leading biomarker of cognitive aging. Here is what you can do about it.',
    readTime: '10 min read',
  },
  {
    slug: '10-lifestyle-factors-brain-aging',
    tag: 'Risk Factors',
    chapter: 'Chapter 14',
    title: '10 Lifestyle Factors That Accelerate Brain Aging',
    excerpt: 'From chronic sleep deprivation to a sedentary lifestyle, these modifiable risk factors directly accelerate brain vascular aging — and all of them can be addressed with targeted interventions.',
    readTime: '7 min read',
  },
  {
    slug: 'exercise-and-brain-blood-flow',
    tag: 'Lifestyle',
    chapter: 'Chapter 14',
    title: 'Why Aerobic Exercise is the Single Best Brain Health Intervention',
    excerpt: 'No pharmacological intervention has yet matched the impact of regular aerobic exercise on cerebrovascular health. A 12-week program can reduce brain age by an average of 5.2 years.',
    readTime: '6 min read',
  },
  {
    slug: 'sleep-cerebrovascular-health',
    tag: 'Sleep',
    chapter: 'Chapter 14',
    title: 'Sleep Deprivation and Your Brain\'s Vascular System',
    excerpt: 'Fewer than 6 hours of sleep per night reduces cerebrovascular reactivity by 23%. This is not a rounding error — it is a clinically significant impairment with measurable cognitive consequences.',
    readTime: '5 min read',
  },
  {
    slug: 'mediterranean-diet-brain-aging',
    tag: 'Nutrition',
    chapter: 'Chapter 14',
    title: 'The Mediterranean Diet\'s Impact on Brain Age',
    excerpt: 'A Mediterranean-style dietary pattern reduces brain vascular aging by an average of 4.1 years over six months. Here is the mechanism — and how to implement it practically.',
    readTime: '7 min read',
  },
];

function PostCard({ post }: { post: typeof posts[0] }) {
  return (
    <Link href={`/blog/${post.slug}`} style={{ display: 'block', textDecoration: 'none' }}>
      <article style={{
        backgroundColor: '#f9f9f9',
        borderRadius: '16px',
        padding: '32px',
        height: '100%',
        cursor: 'pointer',
        border: '1px solid transparent',
        transition: 'border-color 0.2s',
      }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <span style={{
            padding: '4px 12px', backgroundColor: '#eaefff', color: '#0B56D9',
            borderRadius: '100px', fontSize: '11px', fontWeight: '600',
            letterSpacing: '0.5px', textTransform: 'uppercase',
          }}>{post.tag}</span>
          <span style={{
            padding: '4px 12px', backgroundColor: '#f0f0f0', color: '#646464',
            borderRadius: '100px', fontSize: '11px', fontWeight: '600',
            letterSpacing: '0.5px',
          }}>{post.chapter}</span>
        </div>
        <h3 style={{
          fontSize: '18px', fontWeight: '700', color: '#111',
          lineHeight: '1.4', marginBottom: '12px', letterSpacing: '-0.2px',
        }}>{post.title}</h3>
        <p style={{ fontSize: '14px', color: '#646464', lineHeight: '1.7', marginBottom: '20px' }}>
          {post.excerpt}
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#0B56D9' }}>Read article →</span>
          <span style={{ fontSize: '12px', color: '#8D8D8D' }}>{post.readTime}</span>
        </div>
      </article>
    </Link>
  );
}
