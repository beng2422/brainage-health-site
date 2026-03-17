'use client';

interface Partner {
  name: string;
  logo: string;
  url: string;
  dark: boolean;
}

export default function PartnerLogo({ partner }: { partner: Partner }) {
  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      title={partner.name}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: partner.dark ? '10px 18px' : '0',
        backgroundColor: partner.dark ? '#1a1a2e' : 'transparent',
        borderRadius: partner.dark ? '8px' : '0',
        opacity: 0.75,
        transition: 'opacity 0.2s',
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0.75'; }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={partner.logo}
        alt={partner.name}
        style={{ height: '36px', width: 'auto', maxWidth: '160px', objectFit: 'contain' }}
      />
    </a>
  );
}
