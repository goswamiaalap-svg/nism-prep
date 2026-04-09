'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, BookOpen, Zap } from 'lucide-react';
import { usePathname } from 'next/navigation';

const navLinks = [
  { label: 'Courses', href: '/courses' },
  { label: 'Free Demo', href: '/demo/series-va-mutual-fund-distributors' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Blog', href: '/blog' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container-custom">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '3.5rem' }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '1.75rem',
              height: '1.75rem',
              background: 'var(--accent-blue)',
              borderRadius: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <BookOpen size={16} color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>
              <span style={{ color: 'var(--accent-blue)' }}>NISM</span>
              <span style={{ color: 'var(--text-primary)' }}>aster</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="desktop-nav">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '1rem',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: pathname === link.href ? 'var(--accent-blue)' : 'var(--text-secondary)',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (pathname !== link.href) {
                    (e.target as HTMLElement).style.color = 'var(--accent-blue)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (pathname !== link.href) {
                    (e.target as HTMLElement).style.color = 'var(--text-secondary)';
                  }
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA / Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link href="/login" style={{
              padding: '0.4rem 1rem',
              borderRadius: '20px',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--text-primary)',
              transition: 'all 0.2s',
              display: 'none',
            }} className="desktop-nav">
              Login
            </Link>
            <Link href="/courses">
              <button className="btn-primary" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '6px 16px',
                fontSize: '13px',
                borderRadius: '20px',
              }}>
                <Zap size={14} />
                Get Started
              </button>
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setOpen(!open)}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '0.45rem',
                cursor: 'pointer',
                color: 'var(--text-primary)',
                display: 'none',
              }}
              className="mobile-menu-btn"
              aria-label="Toggle menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div style={{
            position: 'absolute',
            top: '3.5rem',
            left: 0,
            right: 0,
            background: 'white',
            borderBottom: '1px solid var(--border)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
          }}>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  fontSize: '15px',
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/login" onClick={() => setOpen(false)} style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-primary)' }}>
              Login
            </Link>
            <Link href="/courses" onClick={() => setOpen(false)}>
              <button className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Get Started</button>
            </Link>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .desktop-nav { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
