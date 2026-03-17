import Image from 'next/image';
import Link from 'next/link';
import ServiceCard from './components/ServiceCard';
import BlogCard from './components/BlogCard';
import PartnerLogo from './components/PartnerLogo';

const services = [
  {
    num: '1',
    title: 'BRAINAGE PATIENT PORTAL',
    desc: 'Access your personalized brain health dashboard, track your brain age score, and monitor progress over time.',
    img: '/images/brain-age-number.jpg',
    href: '/brainage',
    internal: true,
  },
  {
    num: '2',
    title: 'BRAINAGE PROVIDER',
    desc: 'Clinical tools for healthcare providers to assess and track patient brain health metrics and risk factors.',
    img: '/images/TCD-square.png',
    href: 'https://brain-age-calc.vercel.app/',
    internal: false,
  },
  {
    num: '3',
    title: 'VASCULAR RESEARCH',
    desc: 'Peer-reviewed research on cerebrovascular health, transcranial Doppler studies, and brain blood flow optimization.',
    img: '/images/wireframe-brain-bloodflow.jpg',
    href: '/research',
    internal: true,
  },
  {
    num: '4',
    title: 'NEUROVASA SUPPLEMENT',
    desc: 'A research-backed nutritional supplement formulated to support cerebrovascular health and cognitive function.',
    img: '/images/neurovasalabel.jpg',
    href: 'https://neurovasa.com',
    internal: false,
  },
  {
    num: '5',
    title: 'BRAINFLOW BOOK',
    desc: 'An evidence-based guide to understanding and improving brain blood flow for lifelong cognitive vitality.',
    img: '/images/brainflow-book.jpg',
    href: 'https://brainflowbook.com',
    internal: false,
  },
  {
    num: '6',
    title: 'OTHER RESEARCH',
    desc: 'Explore our broader body of research on neurological health, aging, and brain optimization strategies.',
    img: '/images/IR.png',
    href: '/research',
    internal: true,
  },
];

const partners = [
  {
    name: 'NeuroStar TMS',
    logo: '/images/logo-neurostar.svg',
    url: 'https://neurostar.com',
    dark: false,
  },
  {
    name: 'MagVenture',
    logo: '/images/logo-magventure-white.svg',
    url: 'https://magventure.com',
    dark: true,
  },
  {
    name: 'DWL Transcranial Doppler',
    logo: '/images/logo-dwl.png',
    url: 'https://dwl.de',
    dark: true,
  },
  {
    name: 'Wearable Sensing',
    logo: '/images/logo-wearablesensing.png',
    url: 'https://wearablesensing.com',
    dark: false,
  },
  {
    name: 'Natus',
    logo: '/images/logo-natus.png',
    url: 'https://natus.com',
    dark: false,
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        height: '100vh',
        minHeight: '600px',
        marginTop: '-88px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {/* Background Image */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image
            src="/images/wireframe-brain-bloodflow.jpg"
            alt="Brain neural network"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            priority
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.6) 100%)',
          }} />
        </div>

        {/* Hero Content */}
        <div style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          padding: '0 24px',
          maxWidth: '800px',
        }}>
          <h1 style={{
            fontSize: 'clamp(48px, 8vw, 90px)',
            fontWeight: '800',
            color: '#fff',
            lineHeight: '1.05',
            letterSpacing: '-2px',
            marginBottom: '32px',
          }}>
            Optimizing<br />brain health
          </h1>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://brainage-screen.com" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '100px',
              color: '#fff',
              fontSize: '15px',
              fontWeight: '500',
            }}>
              Brain Age Screening →
            </a>
            <Link href="/research" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              background: '#0B56D9',
              borderRadius: '100px',
              color: '#fff',
              fontSize: '15px',
              fontWeight: '500',
            }}>
              Our Research →
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'rgba(255,255,255,0.6)',
        }}>
          <span style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.6), transparent)',
          }} />
        </div>
      </section>

      {/* ── SERVICES GRID ────────────────────────────────────────── */}
      <section style={{
        backgroundColor: '#111111',
        padding: '100px 32px',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2px',
          }}>
            {services.map((s) => (
              <ServiceCard key={s.num} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNERS ─────────────────────────────────────────────── */}
      <section style={{
        backgroundColor: '#f5f7ff',
        padding: '80px 32px',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '13px',
            fontWeight: '600',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: '#8D8D8D',
            marginBottom: '48px',
          }}>
            OUR PARTNERS
          </h2>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '48px',
          }}>
            {partners.map((p) => (
              <PartnerLogo key={p.name} partner={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── BRAIN HEALTH INSIGHTS ────────────────────────────────── */}
      <section style={{
        backgroundColor: '#fff',
        padding: '100px 32px',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '48px',
            flexWrap: 'wrap',
            gap: '16px',
          }}>
            <div>
              <p style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', color: '#0B56D9', marginBottom: '8px' }}>FROM THE BOOK</p>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '700', color: '#111', letterSpacing: '-0.5px' }}>Brain Health Insights</h2>
            </div>
            <Link href="/blog" style={{
              fontSize: '14px',
              fontWeight: '500',
              color: '#0B56D9',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              View all articles →
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
          }}>
            <BlogCard
              tag="Brain Health"
              title="The Connection Between Blood Flow and Brain Aging"
              excerpt="Your brain uses 20% of your body's total blood supply. When cerebrovascular flow decreases — even modestly — cognitive function, memory, and processing speed are all affected..."
              href="/blog"
            />
            <BlogCard
              tag="Risk Factors"
              title="10 Lifestyle Factors That Accelerate Brain Aging"
              excerpt="Emerging research identifies several modifiable risk factors that directly accelerate brain aging — from chronic sleep deprivation to sedentary behavior and dietary choices..."
              href="/blog"
            />
            <BlogCard
              tag="Research"
              title="What Your Brain Age Score Actually Means"
              excerpt="Brain age is not the same as chronological age. A 45-year-old can have the brain biology of someone 10 years younger — or older. Here is what the science says..."
              href="/brainage"
            />
          </div>
        </div>
      </section>
    </>
  );
}

