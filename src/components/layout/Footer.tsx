'use client';
import Link from 'next/link';
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react';

const SocialIcons = {
  Instagram: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  Twitter: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  Youtube: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  Linkedin: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
};

const modules = [
  { label: 'Series V-A: Mutual Fund', href: '/course/series-va-mutual-fund-distributors' },
  { label: 'Series VIII: Equity Derivatives', href: '/course/series-viii-equity-derivatives' },
  { label: 'Series XV: Research Analyst', href: '/course/series-xv-research-analyst' },
  { label: 'Series X-A: Investment Adviser', href: '/course/series-xa-investment-adviser-level1' },
  { label: 'IC-38: Insurance Agents', href: '/course/ic-38-insurance-agents-exam' },
];

const quickLinks = [
  { label: 'All Courses', href: '/courses' },
  { label: 'Free Demo Test', href: '/demo/series-va-mutual-fund-distributors' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Blog & Study Tips', href: '/blog' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Contact Us', href: '/contact' },
];

const legal = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Refund Policy', href: '/refund' },
  { label: 'Disclaimer', href: '/disclaimer' },
];

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(180deg, #0F172A 0%, #080E1A 100%)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      marginTop: 'auto',
    }}>
      <div className="container-custom" style={{ paddingTop: '4rem', paddingBottom: '2rem' }}>
        {/* Top grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem',
        }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{
                width: '2rem',
                height: '2rem',
                background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                borderRadius: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <BookOpen size={16} color="white" />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>
                <span className="gradient-text-blue">NISM</span>
                <span style={{ color: '#F59E0B' }}>aster</span>
              </span>
            </Link>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              India&apos;s most affordable NISM & Insurance exam preparation platform. 30+ modules, 1000+ questions each.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {[
                { icon: <SocialIcons.Instagram />, href: '#', label: 'Instagram' },
                { icon: <SocialIcons.Twitter />, href: '#', label: 'Twitter' },
                { icon: <SocialIcons.Youtube />, href: '#', label: 'YouTube' },
                { icon: <SocialIcons.Linkedin />, href: '#', label: 'LinkedIn' },
              ].map(({ icon, href, label }) => (
                <a key={label} href={href} aria-label={label} style={{
                  width: '2.2rem', height: '2.2rem',
                  borderRadius: '0.5rem',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.5)',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(59,130,246,0.15)';
                    (e.currentTarget as HTMLElement).style.color = '#60A5FA';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(59,130,246,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                    (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Popular Modules */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem' }}>
              Popular Modules
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {modules.map((m) => (
                <li key={m.label}>
                  <Link href={m.href} style={{
                    color: 'rgba(255,255,255,0.55)',
                    fontSize: '0.85rem',
                    transition: 'color 0.2s',
                  }}
                    onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#60A5FA'}
                    onMouseLeave={(e) => (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.55)'}
                  >
                    {m.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/courses" style={{ color: '#60A5FA', fontSize: '0.85rem', fontWeight: 600 }}>
                  View all 30+ modules →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} style={{
                    color: 'rgba(255,255,255,0.55)',
                    fontSize: '0.85rem',
                    transition: 'color 0.2s',
                  }}
                    onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#60A5FA'}
                    onMouseLeave={(e) => (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.55)'}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem' }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { icon: <Mail size={14} />, text: 'support@nismaster.in' },
                { icon: <Phone size={14} />, text: '+91 98765 43210' },
                { icon: <MapPin size={14} />, text: 'Mumbai, Maharashtra, India' },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                  <span style={{ color: '#60A5FA', flexShrink: 0 }}>{icon}</span>
                  {text}
                </div>
              ))}
            </div>

            {/* Legal links */}
            <div style={{ marginTop: '1.5rem' }}>
              <h4 style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.75rem' }}>
                Legal
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {legal.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem', transition: 'color 0.2s' }}
                      onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#60A5FA'}
                      onMouseLeave={(e) => (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.45)'}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '0.75rem',
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.75rem', lineHeight: 1.7 }}>
            <strong style={{ color: 'rgba(255,255,255,0.5)' }}>Disclaimer:</strong> NISMaster is an independent exam preparation platform and is NOT affiliated with, endorsed by, or associated with NISM (National Institute of Securities Markets), SEBI (Securities and Exchange Board of India), IRDAI, or any other regulatory body. All trademarks and series names belong to their respective owners.
          </p>
        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          paddingTop: '1rem',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} NISMaster. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>Secured by</span>
            <span style={{
              background: 'rgba(59,130,246,0.1)',
              border: '1px solid rgba(59,130,246,0.2)',
              borderRadius: '0.35rem',
              padding: '0.15rem 0.5rem',
              fontSize: '0.7rem',
              color: '#60A5FA',
              fontWeight: 700,
            }}>
              SSL 256-bit
            </span>
            <span style={{
              background: 'rgba(245,158,11,0.1)',
              border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: '0.35rem',
              padding: '0.15rem 0.5rem',
              fontSize: '0.7rem',
              color: '#F59E0B',
              fontWeight: 700,
            }}>
              Razorpay
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
