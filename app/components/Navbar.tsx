'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const navLinks = [
  { label: 'BrainAge', href: '/brainage' },
  { label: 'Research', href: '/research' },
  { label: 'LA Brain Science', href: 'https://losangelesbrain.com', external: true },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  // Close on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Only go transparent over the home page hero; all other pages stay solid
  const isTransparent = pathname === '/' && !scrolled && !menuOpen;

  return (
    <div ref={navRef}>
      {/* ── Floating pill header ────────────────────────────────── */}
      <header style={{
        position: 'fixed',
        top: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        width: 'calc(100% - 48px)',
        maxWidth: '1100px',
        backgroundColor: isTransparent
          ? 'rgba(255,255,255,0.25)'
          : 'rgba(255,255,255,0.88)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: menuOpen ? '24px 24px 0 0' : '100px',
        border: isTransparent
          ? '1px solid rgba(255,255,255,0.35)'
          : '1px solid rgba(0,0,0,0.08)',
        boxShadow: isTransparent
          ? '0 2px 16px rgba(0,0,0,0.06)'
          : '0 4px 24px rgba(0,0,0,0.1)',
        padding: '0 20px 0 24px',
        height: '56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background-color 0.3s, border-color 0.3s, box-shadow 0.3s, border-radius 0.2s',
      }}>
        {/* Logo */}
        <Link href="/" style={{
          fontSize: '16px',
          fontWeight: '700',
          color: isTransparent ? '#fff' : '#0B56D9',
          letterSpacing: '-0.3px',
          whiteSpace: 'nowrap',
          flexShrink: 0,
          transition: 'color 0.3s',
          textShadow: isTransparent ? '0 1px 4px rgba(0,0,0,0.3)' : 'none',
        }}>
          BrainAge Health
        </Link>

        {/* Desktop nav links */}
        <nav style={{
          display: 'flex',
          gap: '2px',
          alignItems: 'center',
        }} className="bah-desktop-nav">
          {navLinks.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '13px',
                  fontWeight: '500',
                  color: isTransparent ? 'rgba(255,255,255,0.9)' : '#333',
                  padding: '6px 14px',
                  borderRadius: '100px',
                  transition: 'background 0.15s, color 0.15s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = isTransparent ? 'rgba(255,255,255,0.15)' : '#f0f0f0';
                }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontSize: '13px',
                  fontWeight: '500',
                  color: pathname === link.href
                    ? (isTransparent ? '#fff' : '#0B56D9')
                    : (isTransparent ? 'rgba(255,255,255,0.9)' : '#333'),
                  padding: '6px 14px',
                  borderRadius: '100px',
                  backgroundColor: pathname === link.href
                    ? (isTransparent ? 'rgba(255,255,255,0.2)' : '#eaefff')
                    : 'transparent',
                  transition: 'background 0.15s, color 0.15s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => {
                  if (pathname !== link.href) {
                    (e.currentTarget as HTMLElement).style.backgroundColor = isTransparent ? 'rgba(255,255,255,0.15)' : '#f0f0f0';
                  }
                }}
                onMouseLeave={e => {
                  if (pathname !== link.href) {
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                  }
                }}
              >
                {link.label}
              </Link>
            )
          )}

          <a
            href="https://brainage-screen.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginLeft: '6px',
              fontSize: '13px',
              fontWeight: '600',
              color: '#fff',
              backgroundColor: '#0B56D9',
              padding: '8px 18px',
              borderRadius: '100px',
              whiteSpace: 'nowrap',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#0f2ccf'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#0B56D9'; }}
          >
            Brain Age Screening
          </a>
        </nav>

        {/* Hamburger (mobile only) */}
        <button
          onClick={() => setMenuOpen(prev => !prev)}
          className="bah-hamburger"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '6px',
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            marginLeft: 'auto',
          }}
          aria-label="Toggle menu"
        >
          <span style={{
            display: 'block', width: '20px', height: '2px',
            background: isTransparent ? '#fff' : '#111',
            transition: 'all 0.2s',
            transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none',
          }} />
          <span style={{
            display: 'block', width: '20px', height: '2px',
            background: isTransparent ? '#fff' : '#111',
            transition: 'all 0.2s', opacity: menuOpen ? 0 : 1,
          }} />
          <span style={{
            display: 'block', width: '20px', height: '2px',
            background: isTransparent ? '#fff' : '#111',
            transition: 'all 0.2s',
            transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none',
          }} />
        </button>
      </header>

      {/* ── Mobile dropdown — attached to pill ───────────────────── */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 'calc(16px + 56px)',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'calc(100% - 48px)',
          maxWidth: '1100px',
          zIndex: 999,
          backgroundColor: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: '0 0 24px 24px',
          border: '1px solid rgba(0,0,0,0.08)',
          borderTop: 'none',
          boxShadow: '0 16px 40px rgba(0,0,0,0.12)',
          padding: '8px 12px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}>
          {navLinks.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '15px', fontWeight: '500', color: '#111', padding: '12px 16px', borderRadius: '12px' }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontSize: '15px', fontWeight: '500',
                  color: pathname === link.href ? '#0B56D9' : '#111',
                  backgroundColor: pathname === link.href ? '#eaefff' : 'transparent',
                  padding: '12px 16px', borderRadius: '12px',
                }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      )}

      {/* Backdrop overlay — click outside to close */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 998,
            background: 'transparent',
          }}
        />
      )}

      <style>{`
        @media (max-width: 900px) {
          .bah-desktop-nav { display: none !important; }
          .bah-hamburger { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
