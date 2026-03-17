'use client';

import Link from 'next/link';

interface BlogCardProps {
  tag: string;
  title: string;
  excerpt: string;
  href: string;
}

export default function BlogCard({ tag, title, excerpt, href }: BlogCardProps) {
  return (
    <Link href={href} style={{ display: 'block', textDecoration: 'none' }}>
      <article
        style={{
          backgroundColor: '#f9f9f9',
          borderRadius: '12px',
          padding: '32px',
          height: '100%',
          transition: 'box-shadow 0.2s',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.1)'; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
      >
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
          marginBottom: '16px',
        }}>{tag}</span>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '700',
          color: '#111',
          lineHeight: '1.4',
          marginBottom: '12px',
          letterSpacing: '-0.2px',
        }}>{title}</h3>
        <p style={{
          fontSize: '14px',
          color: '#646464',
          lineHeight: '1.7',
        }}>{excerpt}</p>
        <div style={{ marginTop: '20px', fontSize: '13px', fontWeight: '600', color: '#0B56D9' }}>
          Read more →
        </div>
      </article>
    </Link>
  );
}
