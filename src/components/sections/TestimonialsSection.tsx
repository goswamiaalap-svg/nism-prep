'use client';
import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedCounter from '../ui/AnimatedCounter';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Passed Series V-A',
    score: '76/100',
    avatar: 'PS',
    color: '#0071E3',
    rating: 5,
    text: 'Cleared NISM Series V-A on my first attempt with 76 marks! The 1,200+ questions covered every possible topic. The explanations are crystal clear and the mock tests feel exactly like the real exam. Best part — it costs only ₹399!',
    timestamp: 'March 2026',
  },
  {
    name: 'Rahul Mehta',
    role: 'Passed Series VIII',
    score: '82/100',
    avatar: 'RM',
    color: '#34C759',
    rating: 5,
    text: 'I tried NISMExams.in first and paid ₹599 for only 400 questions. Then I found NISMaster. 1,100 questions at ₹399? The analytics dashboard showed exactly which chapters I was weak in. Scored 82 in Equity Derivatives!',
    timestamp: 'February 2026',
  },
  {
    name: 'Anjali Patel',
    role: 'Passed IC-38',
    score: '74/100',
    avatar: 'AP',
    color: '#FF9500',
    rating: 5,
    text: 'As a new insurance agent, IC-38 was daunting. NISMaster\'s 700+ questions with detailed explanations made it easy. The chapter-wise tests helped me focus on weak areas. Passed comfortably with 74%!',
    timestamp: 'January 2026',
  },
  {
    name: 'Kiran Reddy',
    role: 'Passed Series XV',
    score: '68/100',
    avatar: 'KR',
    color: '#8E2DE2',
    rating: 5,
    text: 'Research Analyst exam has 40 case studies which terrified me. NISMaster was the ONLY platform with dedicated case study practice. The streak tracker kept me motivated daily. Passed on first attempt!',
    timestamp: 'March 2026',
  },
  {
    name: 'Suresh Nair',
    role: 'Passed Series X-A & X-B',
    score: '71 & 69/100',
    avatar: 'SN',
    color: '#FF3B30',
    rating: 5,
    text: 'Needed both Investment Adviser certifications. Bought the bundle at ₹999 — incredible value. The leaderboard gamification made studying fun. Cleared both exams within 3 weeks!',
    timestamp: 'February 2026',
  },
  {
    name: 'Deepika Joshi',
    role: 'Passed Series VI',
    score: '79/100',
    avatar: 'DJ',
    color: '#0071E3',
    rating: 5,
    text: 'The mobile PWA works perfectly even offline! Studied during my commute every day. The progress rings showed I was at 65% preparation before the exam — exactly where I needed to be. Scored 79!',
    timestamp: 'January 2026',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#FF9500">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, []);

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 5000);
  };

  return (
    <section className="section" style={{ background: '#F5F5F7' }}>
      <div className="container-custom">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-tag" style={{ color: 'var(--accent-blue)' }}>Testimonials</div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)', fontWeight: 600, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', color: '#1D1D1F' }}>
            <AnimatedCounter end={10000} suffix="+" /> Students Already Cleared
          </h2>
          <p style={{ color: '#6E6E73', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Join thousands of successful candidates who cleared their exams with NISMaster.
          </p>
        </div>

        <div style={{ position: 'relative', maxWidth: '1100px', margin: '0 auto' }}>
          {/* Main Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {[
              testimonials[(current) % testimonials.length],
              testimonials[(current + 1) % testimonials.length],
              testimonials[(current + 2) % testimonials.length],
            ].slice(0, 3).map((t, i) => (
              <div
                key={`${t.name}-${i}`}
                className="testimonial-card"
                style={{ 
                  background: 'white', 
                  opacity: i === 1 ? 1 : 0.4, 
                  transform: i === 1 ? 'scale(1.05)' : 'scale(1)', 
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  zIndex: i === 1 ? 2 : 1,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  padding: '2rem'
                }}
              >
                <Stars count={t.rating} />
                <p style={{ color: '#1D1D1F', fontSize: '1rem', lineHeight: 1.6, flex: 1, fontWeight: 400 }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                  <div style={{
                    width: '3rem',
                    height: '3rem',
                    borderRadius: '50%',
                    background: `${t.color}10`,
                    border: `1px solid ${t.color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    color: t.color,
                    flexShrink: 0,
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '15px', color: '#1D1D1F' }}>{t.name}</div>
                    <div style={{ color: '#6E6E73', fontSize: '13px' }}>{t.role}</div>
                  </div>
                  <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                    <div style={{
                      background: '#EBF4FF',
                      borderRadius: '12px',
                      padding: '4px 10px',
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#0071E3',
                    }}>
                      {t.score}
                    </div>
                    <div style={{ color: '#86868B', fontSize: '11px', marginTop: '4px' }}>{t.timestamp}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.5rem', marginTop: '3rem' }}>
            <button onClick={() => { prev(); resetTimer(); }} style={{
              background: 'white',
              border: '1px solid #D2D2D7',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#1D1D1F',
              transition: 'all 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }} onMouseEnter={e => e.currentTarget.style.borderColor = '#0071E3'} onMouseLeave={e => e.currentTarget.style.borderColor = '#D2D2D7'}>
              <ChevronLeft size={20} />
            </button>
            <div style={{ display: 'flex', gap: '8px' }}>
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => { setCurrent(i); resetTimer(); }} style={{
                  width: i === current ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '10px',
                  background: i === current ? '#0071E3' : '#D2D2D7',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }} />
              ))}
            </div>
            <button onClick={() => { next(); resetTimer(); }} style={{
              background: 'white',
              border: '1px solid #D2D2D7',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#1D1D1F',
              transition: 'all 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }} onMouseEnter={e => e.currentTarget.style.borderColor = '#0071E3'} onMouseLeave={e => e.currentTarget.style.borderColor = '#D2D2D7'}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .testimonial-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
