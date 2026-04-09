'use client';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Zap, Trophy, Clock, BarChart2, BookOpen, Shield, Smartphone, Star, TrendingUp, Users, Award, Play, ChevronRight, Monitor, Target, Sparkles, GraduationCap, X } from 'lucide-react';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import { courses } from '@/lib/data/courses';
import { useState, useEffect, useRef } from 'react';

const marqueeItems = [
  '🇮🇳 India\'s Lowest Price Guarantee',
  '📚 550 Questions Per Module',
  '🎯 10,000+ Students Already Passed',
  '⚡ Updated for 2026 Syllabus',
  '🏆 30+ NISM & Insurance Modules',
  '📱 Works on Mobile as PWA App',
  '💸 Starting at Just ₹399',
  '✅ 10 Mock Tests Per Course',
];

const features = [
  { icon: <BookOpen size={24} />, title: '1,000–1,500 Questions', desc: 'The most questions per module in India, double what competitors offer.', color: '#0071E3' },
  { icon: <Zap size={24} />, title: 'Real Exam Simulation', desc: 'Negative marking, 2-hour timer, question navigation — just like the real NISM exam.', color: '#FF9500' },
  { icon: <BarChart2 size={24} />, title: 'Smart Analytics', desc: 'Topic-wise accuracy, score trends, weak area identification with visual charts.', color: '#34C759' },
  { icon: <Smartphone size={24} />, title: 'PWA Mobile App', desc: 'Install on Android/iOS, study offline, push notifications for exam reminders.', color: '#AF52DE' },
  { icon: <Shield size={24} />, title: 'Lowest Price Guaranteed', desc: 'Prices start at ₹299/module — ₹300 cheaper than all major competitors.', color: '#FF3B30' },
  { icon: <Star size={24} />, title: 'AI-Powered Notes', desc: 'Generate AI study notes and doubt-solving for every chapter. Learn faster.', color: '#0071E3' },
];

const steps = [
  { step: '01', title: 'Choose Your Module', desc: 'Browse 30+ NISM & Insurance modules. Each shows question count, pricing, and a free demo test.', icon: <Monitor size={28} />, color: '#0071E3' },
  { step: '02', title: 'Get Instant Access', desc: 'Pay ₹299–₹549 via UPI/card. Access unlocks immediately — no waiting, no forms.', icon: <Zap size={28} />, color: '#FF9500' },
  { step: '03', title: 'Ace the Exam', desc: 'Take 10+ mock tests, review every explanation, and clear the exam with 90%+ confidence.', icon: <Target size={28} />, color: '#34C759' },
];

const comparisonData = [
  { feature: 'Questions Per Module', us: '550+', comp1: '400–600', comp2: '300–500' },
  { feature: 'Starting Price', us: '₹399', comp1: '₹599', comp2: '₹799' },
  { feature: 'Free Demo Test', us: '✓ Yes', comp1: '✓ Yes', comp2: '✓ Limited' },
  { feature: 'AI Study Notes', us: '✓ Yes', comp1: '✗ No', comp2: '✗ No' },
  { feature: 'Mock Tests (10/course)', us: '✓ Yes', comp1: '✓ Limited', comp2: '✗ No' },
  { feature: 'Grand Mock (100Q)', us: '✓ Yes', comp1: '✗ No', comp2: '✗ No' },
  { feature: 'Detailed Explanations', us: '✓ Every Q', comp1: '✓ Some', comp2: '✓ Some' },
  { feature: 'Mobile Optimized', us: '✓ PWA App', comp1: '✓ Responsive', comp2: '✗ No' },
];

const pricingPlans = [
  {
    name: 'Starter',
    duration: '15 Days',
    priceKey: 'price15' as const,
    features: ['Full Question Bank (550+ Qs)', 'All 10 Mock Tests', 'Detailed Explanations', 'Performance Analytics'],
    color: '#6E6E73',
    popular: false,
  },
  {
    name: 'Popular',
    duration: '30 Days',
    priceKey: 'price30' as const,
    features: ['Everything in Starter', 'AI Study Notes', 'Ask Doubt (AI Tutor)', 'Priority Support', 'Exam Tips & Tricks'],
    color: '#0071E3',
    popular: true,
  },
  {
    name: 'Pro',
    duration: '90 Days',
    priceKey: 'price90' as const,
    features: ['Everything in Popular', '3x More Time', 'Unlimited Retakes', 'Doubt Solving', 'Certificate of Completion'],
    color: '#34C759',
    popular: false,
  },
];

const popularCourses = courses.filter(c => c.badge === 'bestseller').slice(0, 6);

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  
  return { ref, isVisible };
}

export default function HomePage() {
  const featuresAnim = useInView();
  const stepsAnim = useInView();
  const coursesAnim = useInView();
  const comparisonAnim = useInView();
  const pricingAnim = useInView();

  return (
    <div style={{ paddingTop: '4rem', background: '#FFFFFF' }}>

      {/* ── HERO ── */}
      <section style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', background: '#FBFBFD', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: '-20%', right: '-15%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(0,113,227,0.06) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(52,199,89,0.04) 0%, transparent 70%)', borderRadius: '50%' }} />
        
        <div className="container-custom" style={{ position: 'relative', zIndex: 1, paddingTop: '5rem', paddingBottom: '5rem' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            {/* Fixed: Pill badge — no longer full width */}
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center',
              gap: '8px',
              background: 'white', 
              border: '1px solid #E5E5EA', 
              color: '#1D1D1F',
              fontSize: '13px',
              fontWeight: 500,
              padding: '8px 20px',
              borderRadius: '999px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              marginBottom: '1.75rem',
            }}>
              <span style={{ width: '8px', height: '8px', background: '#34C759', borderRadius: '50%', animation: 'pulse-green 2s infinite' }} />
              India&apos;s #1 NISM Preparation Platform
            </div>

            <h1 style={{
              fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              marginBottom: '1.5rem',
              color: '#1D1D1F'
            }}>
              Clear Your <span style={{ background: 'linear-gradient(135deg, #0071E3, #00C4CC)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>NISM Exam</span><br />
              on the First Attempt.
            </h1>

            <p style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
              color: '#6E6E73',
              lineHeight: 1.6,
              marginBottom: '2.5rem',
              maxWidth: '620px',
              margin: '0 auto 2.5rem',
            }}>
              Access the most comprehensive question bank in India with <strong style={{ color: '#1D1D1F' }}>550 MCQs per module</strong>. Starting at just <strong style={{ color: '#1D1D1F' }}>₹399</strong>. Join 10,000+ successful candidates.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
              <Link href="/courses">
                <button className="btn-primary" style={{ height: '56px', padding: '0 36px', fontSize: '17px', borderRadius: '28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Start Studying Now <ArrowRight size={18} />
                </button>
              </Link>
              <Link href="/demo/series-va-mutual-fund-distributors">
                <button className="btn-outline" style={{ height: '56px', padding: '0 32px', fontSize: '17px', border: '1px solid #D2D2D7', background: 'white', color: '#1D1D1F', borderRadius: '28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Play size={16} /> Try Free Demo
                </button>
              </Link>
            </div>

            {/* Compact Stats */}
            <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
              {[
                { value: '10,000+', label: 'Students Passed', icon: <Users size={16} /> },
                { value: '4.9/5', label: 'Student Rating', icon: <Star size={16} /> },
                { value: '30+', label: 'NISM Modules', icon: <BookOpen size={16} /> },
                { value: '94%', label: 'Pass Rate', icon: <TrendingUp size={16} /> },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: '#0071E3', marginBottom: '4px' }}>
                    {s.icon}
                    <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1D1D1F' }}>{s.value}</span>
                  </div>
                  <div style={{ color: '#86868B', fontSize: '13px', fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background: 'linear-gradient(90deg, #0071E3, #00C4CC)', padding: '14px 0' }}>
        <div className="marquee-container" style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
          <div className="marquee-track" style={{ display: 'inline-block', animation: 'marquee 30s linear infinite' }}>
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} style={{ padding: '0 2.5rem', color: 'white', fontWeight: 600, fontSize: '14px' }}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section className="section" ref={stepsAnim.ref}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-tag" style={{ color: '#0071E3' }}>HOW IT WORKS</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, color: '#1D1D1F', marginBottom: '1rem' }}>
              Three steps to certification.
            </h2>
            <p style={{ color: '#6E6E73', fontSize: '1.15rem', maxWidth: '550px', margin: '0 auto' }}>
              From sign-up to passing — in as little as 7 days.
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            {steps.map((s, i) => (
              <div key={s.step} style={{
                background: '#FFFFFF',
                borderRadius: '28px',
                padding: '2.5rem',
                border: '1px solid #E5E5EA',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: stepsAnim.isVisible ? 'translateY(0)' : 'translateY(30px)',
                opacity: stepsAnim.isVisible ? 1 : 0,
                transitionDelay: `${i * 150}ms`,
              }}>
                <div style={{ position: 'absolute', top: '-10px', right: '-10px', width: '100px', height: '100px', background: `radial-gradient(circle, ${s.color}10, transparent)`, borderRadius: '50%' }} />
                <div style={{
                  width: '56px', height: '56px', borderRadius: '16px',
                  background: `${s.color}12`, color: s.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.5rem',
                  fontSize: '1.5rem', fontWeight: 900,
                }}>
                  {s.step}
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '0.75rem' }}>{s.title}</h3>
                <p style={{ color: '#6E6E73', fontSize: '15px', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="section" style={{ background: '#F5F5F7' }} ref={featuresAnim.ref}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-tag" style={{ color: '#0071E3' }}>WHY NISMASTER</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, color: '#1D1D1F', marginBottom: '1rem' }}>Built for results.</h2>
            <p style={{ color: '#6E6E73', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto' }}>Everything you need to master the NISM curriculum and pass on your first attempt.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {features.map((f, i) => (
              <div key={f.title} style={{
                padding: '2.5rem',
                background: 'white',
                borderRadius: '24px',
                border: '1px solid #E5E5EA',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: featuresAnim.isVisible ? 'translateY(0)' : 'translateY(20px)',
                opacity: featuresAnim.isVisible ? 1 : 0,
                transitionDelay: `${i * 100}ms`,
              }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '14px',
                  background: `${f.color}12`, color: f.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.5rem',
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '0.75rem' }}>{f.title}</h3>
                <p style={{ color: '#6E6E73', fontSize: '15px', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── POPULAR COURSES ── */}
      <section className="section" ref={coursesAnim.ref}>
        <div className="container-custom">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="section-tag" style={{ color: '#0071E3' }}>EXPLORE</div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#1D1D1F' }}>Top Modules</h2>
              <p style={{ color: '#6E6E73' }}>Our most popular exam preparation courses.</p>
            </div>
            <Link href="/courses" style={{ color: '#0071E3', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', fontSize: '15px' }}>
              View All 30+ Modules <ChevronRight size={18} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
            {popularCourses.map((course, i) => (
              <div key={course.id} style={{
                background: 'white',
                borderRadius: '24px',
                padding: '2rem',
                border: '1px solid #E5E5EA',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: coursesAnim.isVisible ? 'translateY(0)' : 'translateY(20px)',
                opacity: coursesAnim.isVisible ? 1 : 0,
                transitionDelay: `${i * 80}ms`,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
              }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.08)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#0071E3', background: '#EBF4FF', padding: '5px 12px', borderRadius: '8px' }}>{course.series}</span>
                  {course.badge && <span style={{ fontSize: '12px', fontWeight: 700, color: '#FF9500' }}>🏆 BESTSELLER</span>}
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1rem', minHeight: '3rem', lineHeight: 1.4 }}>{course.title}</h3>
                
                <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.5rem' }}>
                   <div style={{ fontSize: '13px', color: '#6E6E73', display: 'flex', alignItems: 'center', gap: '4px' }}>
                     <CheckCircle size={14} color="#34C759" /> 550+ Questions
                   </div>
                   <div style={{ fontSize: '13px', color: '#6E6E73', display: 'flex', alignItems: 'center', gap: '4px' }}>
                     <CheckCircle size={14} color="#34C759" /> 10 Mock Papers
                   </div>
                   <div style={{ fontSize: '13px', color: '#6E6E73', display: 'flex', alignItems: 'center', gap: '4px' }}>
                     <CheckCircle size={14} color="#FFD700" /> 🏆 Grand Mock
                   </div>
                </div>

                <div style={{ marginTop: 'auto' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                     <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>₹{course.price30}</span>
                     <span style={{ fontSize: '1rem', color: '#86868B', textDecoration: 'line-through' }}>₹{course.originalPrice}</span>
                     <span style={{ fontSize: '12px', fontWeight: 700, color: '#34C759', background: '#ECFDF5', padding: '3px 8px', borderRadius: '6px' }}>
                       Save ₹{course.originalPrice - course.price30}
                     </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                     <Link href={`/dashboard/course/${course.slug}`}>
                       <button className="btn-primary" style={{ width: '100%', fontSize: '14px', height: '44px', borderRadius: '12px' }}>Access Course</button>
                     </Link>
                     <Link href={`/demo/${course.slug}`}>
                       <button className="btn-outline" style={{ width: '100%', fontSize: '14px', height: '44px', border: '1px solid #D2D2D7', background: 'white', color: '#1D1D1F', borderRadius: '12px' }}>Free Demo</button>
                     </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section className="section" style={{ background: '#F5F5F7' }} ref={comparisonAnim.ref} id="compare">
        <div className="container-custom" style={{ maxWidth: '900px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="section-tag" style={{ color: '#0071E3' }}>COMPARISON</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)', fontWeight: 700, color: '#1D1D1F', marginBottom: '0.75rem' }}>
              Why students switch to NISMaster
            </h2>
            <p style={{ color: '#6E6E73', fontSize: '1.1rem' }}>More questions, lower prices, better features.</p>
          </div>

          <div style={{
            background: 'white',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid #E5E5EA',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
            transition: 'all 0.6s ease',
            transform: comparisonAnim.isVisible ? 'translateY(0)' : 'translateY(30px)',
            opacity: comparisonAnim.isVisible ? 1 : 0,
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'linear-gradient(135deg, #0071E3, #00C4CC)' }}>
                  <th style={{ padding: '1.25rem 1.5rem', textAlign: 'left', color: 'white', fontWeight: 700, fontSize: '14px' }}>Feature</th>
                  <th style={{ padding: '1.25rem 1rem', textAlign: 'center', color: 'white', fontWeight: 800, fontSize: '14px' }}>
                    NISMaster ⚡
                  </th>
                  <th style={{ padding: '1.25rem 1rem', textAlign: 'center', color: 'rgba(255,255,255,0.7)', fontWeight: 500, fontSize: '13px' }}>NISMExams</th>
                  <th style={{ padding: '1.25rem 1rem', textAlign: 'center', color: 'rgba(255,255,255,0.7)', fontWeight: 500, fontSize: '13px' }}>Pass4Sure</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr key={i} style={{ borderBottom: i < comparisonData.length - 1 ? '1px solid #F5F5F7' : 'none' }}>
                    <td style={{ padding: '1rem 1.5rem', fontSize: '14px', fontWeight: 600, color: '#1D1D1F' }}>{row.feature}</td>
                    <td style={{ padding: '1rem', textAlign: 'center', fontSize: '14px', fontWeight: 700, color: '#0071E3', background: i % 2 === 0 ? '#F0F7FF' : 'white' }}>{row.us}</td>
                    <td style={{ padding: '1rem', textAlign: 'center', fontSize: '13px', color: '#6E6E73' }}>{row.comp1}</td>
                    <td style={{ padding: '1rem', textAlign: 'center', fontSize: '13px', color: '#6E6E73' }}>{row.comp2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="section" ref={pricingAnim.ref} id="pricing">
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-tag" style={{ color: '#0071E3' }}>FLEXIBLE PLANS</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)', fontWeight: 700, color: '#1D1D1F', marginBottom: '0.75rem' }}>
              Simple, transparent pricing
            </h2>
            <p style={{ color: '#6E6E73', fontSize: '1.1rem', maxWidth: '550px', margin: '0 auto' }}>
              Every plan includes full access to mock tests, study notes, and explanations. No hidden fees.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', maxWidth: '1000px', margin: '0 auto' }}>
            {pricingPlans.map((plan, i) => (
              <div key={plan.name} style={{
                background: 'white',
                borderRadius: '28px',
                padding: plan.popular ? '3rem 2rem' : '2.5rem 2rem',
                border: plan.popular ? '2px solid #0071E3' : '1px solid #E5E5EA',
                position: 'relative',
                boxShadow: plan.popular ? '0 20px 60px rgba(0,113,227,0.12)' : '0 4px 16px rgba(0,0,0,0.04)',
                transform: pricingAnim.isVisible ? `translateY(${plan.popular ? '-8px' : '0'})` : 'translateY(30px)',
                opacity: pricingAnim.isVisible ? 1 : 0,
                transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                transitionDelay: `${i * 150}ms`,
              }}>
                {plan.popular && (
                  <div style={{
                    position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #0071E3, #00C4CC)',
                    color: 'white', fontSize: '12px', fontWeight: 700,
                    padding: '6px 20px', borderRadius: '999px',
                    letterSpacing: '0.05em', textTransform: 'uppercase',
                  }}>
                    Most Popular
                  </div>
                )}
                <div style={{ fontSize: '13px', fontWeight: 700, color: plan.color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                  {plan.name}
                </div>
                <div style={{ marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '3rem', fontWeight: 800, color: '#1D1D1F' }}>₹{plan.priceKey === 'price15' ? 299 : plan.priceKey === 'price30' ? 399 : 549}</span>
                  <span style={{ color: '#86868B', fontSize: '15px', marginLeft: '4px' }}>/ {plan.duration.toLowerCase()}</span>
                </div>
                <p style={{ color: '#86868B', fontSize: '13px', marginBottom: '2rem' }}>Per module pricing</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  {plan.features.map((f) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#1D1D1F' }}>
                      <CheckCircle size={16} color="#34C759" />
                      {f}
                    </div>
                  ))}
                </div>

                <Link href="/courses">
                  <button className={plan.popular ? 'btn-primary' : 'btn-outline'} style={{
                    width: '100%',
                    height: '52px',
                    borderRadius: '14px',
                    fontSize: '15px',
                    fontWeight: 700,
                    ...(plan.popular ? {} : { border: '1px solid #D2D2D7', background: 'white', color: '#1D1D1F' })
                  }}>
                    Choose {plan.name}
                  </button>
                </Link>
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', color: '#86868B', fontSize: '13px', marginTop: '2rem' }}>
            All prices are per module. GST extra. Instant access after payment.
          </p>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <TestimonialsSection />

      {/* ── FAQ ── */}
      <FAQSection />

      {/* ── CTA BANNER ── */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container-custom">
          <div style={{
            background: 'linear-gradient(135deg, #1D1D1F, #2D2D30)',
            borderRadius: '32px',
            padding: '5rem 2rem',
            textAlign: 'center',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: '-50%', right: '-20%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(0,113,227,0.15), transparent)', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', bottom: '-30%', left: '-10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(52,199,89,0.1), transparent)', borderRadius: '50%' }} />
            
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎓</div>
              <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, marginBottom: '1rem' }}>Ready to ace your exam?</h2>
              <p style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.6)', marginBottom: '2.5rem', maxWidth: '550px', margin: '0 auto 2.5rem' }}>
                Join thousands of successful candidates. Start with a free demo test or get instant access to premium materials.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                 <Link href="/courses">
                   <button className="btn-primary" style={{ height: '56px', padding: '0 36px', borderRadius: '28px', fontSize: '16px' }}>Browse All Courses</button>
                 </Link>
                 <Link href="/demo/series-va-mutual-fund-distributors">
                   <button style={{ height: '56px', padding: '0 32px', borderRadius: '28px', fontSize: '16px', background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s' }}>
                     Try Free Demo
                   </button>
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes pulse-green {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.3); }
        }
      `}</style>
    </div>
  );
}
