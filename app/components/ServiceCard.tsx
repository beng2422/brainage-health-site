'use client';

import Link from 'next/link';

interface Service {
  num: string;
  title: string;
  desc: string;
  img: string;
  href: string;
  internal: boolean;
}

export default function ServiceCard({ service }: { service: Service }) {
  const content = (
    <div
      style={{
        position: 'relative',
        backgroundColor: '#1a1a1a',
        padding: '48px 40px',
        cursor: 'pointer',
        overflow: 'hidden',
        minHeight: '300px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'background 0.3s',
        borderRadius: '2px',
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = '#222'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = '#1a1a1a'; }}
    >
      {service.img && (
        <div style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.08,
          backgroundImage: `url(${service.img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
      )}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <span style={{
          display: 'inline-block',
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: '1.5px solid rgba(255,255,255,0.3)',
          color: 'rgba(255,255,255,0.5)',
          fontSize: '13px',
          fontWeight: '600',
          lineHeight: '34px',
          textAlign: 'center',
          marginBottom: '20px',
        }}>{service.num}</span>
        <h3 style={{
          fontSize: '15px',
          fontWeight: '700',
          color: '#fff',
          letterSpacing: '1px',
          marginBottom: '12px',
          lineHeight: '1.4',
        }}>{service.title}</h3>
        <p style={{
          fontSize: '13px',
          color: '#8D8D8D',
          lineHeight: '1.7',
        }}>{service.desc}</p>
      </div>
      <div style={{ position: 'relative', zIndex: 1, marginTop: '24px' }}>
        <span style={{
          fontSize: '12px',
          fontWeight: '600',
          color: '#0B56D9',
          letterSpacing: '0.5px',
        }}>
          Learn more →
        </span>
      </div>
    </div>
  );

  if (service.internal) {
    return <Link href={service.href} style={{ display: 'block' }}>{content}</Link>;
  }
  return <a href={service.href} target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>{content}</a>;
}
