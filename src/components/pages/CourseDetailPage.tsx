'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, ChevronDown, ChevronRight, BookOpen, Clock, Award, Play, Zap, Star, Users, BarChart2, ShieldCheck, HelpCircle } from 'lucide-react';
import { Course, sampleQuestions } from '@/lib/data/courses';

interface Props { course: Course }

export default function CourseDetailPage({ course }: Props) {
  const [openChapter, setOpenChapter] = useState<number | null>(0);
  const [selectedPlan, setSelectedPlan] = useState<'15' | '30' | '90'>('30');
  const questions = sampleQuestions[course.id] || [];

  const plans = {
    '15': { label: 'Quick Revision', days: '15 Days', price: course.price15 },
    '30': { label: 'Most Popular', days: '30 Days', price: course.price30, popular: true },
    '90': { label: 'Best Value', days: '90 Days', price: course.price90 },
  };
  const plan = plans[selectedPlan];

  return (
    <div style={{ paddingTop: '4rem', minHeight: '100vh', background: '#FFFFFF' }}>
      {/* Breadcrumb */}
      <div style={{ background: '#FBFBFD', borderBottom: '1px solid #D2D2D7', padding: '12px 0' }}>
        <div className="container-custom" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#86868B' }}>
          <Link href="/" style={{ color: '#86868B', textDecoration: 'none' }}>Home</Link>
          <ChevronRight size={12} />
          <Link href="/courses" style={{ color: '#86868B', textDecoration: 'none' }}>Courses</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#1D1D1F', fontWeight: 500 }}>{course.series}</span>
        </div>
      </div>

      <div className="container-custom" style={{ paddingTop: '3rem', paddingBottom: '6rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '3rem', alignItems: 'flex-start' }}>

          {/* LEFT COLUMN */}
          <div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
              <span style={{ 
                fontSize: '12px', 
                fontWeight: 700, 
                color: '#0071E3', 
                background: '#EBF4FF', 
                padding: '4px 10px', 
                borderRadius: '6px' 
              }}>{course.series}</span>
              <span style={{ 
                fontSize: '12px', 
                fontWeight: 700, 
                color: '#34C759', 
                background: '#EAFAF1', 
                padding: '4px 10px', 
                borderRadius: '6px' 
              }}>Updated {course.updatedYear}</span>
            </div>

            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, color: '#1D1D1F', marginBottom: '1rem', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              {course.title}
            </h1>

            <p style={{ color: '#1D1D1F', fontSize: '1.25rem', lineHeight: 1.5, marginBottom: '2.5rem', opacity: 0.8 }}>
              {course.description}
            </p>

            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.5rem', marginBottom: '3rem', background: '#F5F5F7', padding: '2rem', borderRadius: '24px' }}>
              {[
                { label: 'MCQ Questions', value: `${course.totalQuestions.toLocaleString()}+`, color: '#0071E3' },
                { label: 'Mock Tests', value: course.testPapers, color: '#FF9500' },
                { label: 'Chapter Tests', value: course.chapterTests, color: '#34C759' },
                ...(course.caseStudies ? [{ label: 'Case Studies', value: course.caseStudies, color: '#AF52DE' }] : []),
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1D1D1F', marginBottom: '4px' }}>{s.value}</div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#86868B', textTransform: 'uppercase' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Syllabus */}
            <div style={{ marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1.5rem' }}>Course Syllabus</h2>
              <div style={{ border: '1px solid #D2D2D7', borderRadius: '20px', overflow: 'hidden' }}>
                {course.chapters.map((chapter, i) => (
                  <div key={i} style={{ borderBottom: i < course.chapters.length - 1 ? '1px solid #D2D2D7' : 'none' }}>
                    <button
                      onClick={() => setOpenChapter(openChapter === i ? null : i)}
                      style={{
                        width: '100%',
                        padding: '1.25rem 1.5rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: openChapter === i ? '#FBFBFD' : 'white',
                        border: 'none',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                         <span style={{ fontSize: '14px', fontWeight: 700, color: '#86868B', width: '24px' }}>{String(i + 1).padStart(2, '0')}</span>
                         <span style={{ fontSize: '16px', fontWeight: 600, color: '#1D1D1F' }}>{typeof chapter === 'string' ? chapter : chapter.title}</span>
                      </div>
                      <ChevronDown size={18} color="#86868B" style={{ transform: openChapter === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
                    </button>
                    {openChapter === i && (
                      <div style={{ padding: '0 1.5rem 1.5rem 3.5rem', color: '#6E6E73', fontSize: '15px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={14} color="#34C759" /> Detailed study notes</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={14} color="#34C759" /> Chapter-wise MCQ quiz</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={14} color="#34C759" /> AI-powered doubt solving</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={14} color="#34C759" /> Important exam shortcuts</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Questions */}
            {questions.length > 0 && (
              <div style={{ marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1.5rem' }}>Free Sample Questions</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {questions.map((q, i) => (
                    <div key={i} style={{ padding: '2rem', background: '#FBFBFD', borderRadius: '24px', border: '1px solid #D2D2D7' }}>
                      <div style={{ display: 'flex', gap: '12px', marginBottom: '1.5rem' }}>
                        <span style={{ 
                          width: '28px', 
                          height: '28px', 
                          borderRadius: '8px', 
                          background: '#EBF4FF', 
                          color: '#0071E3', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          fontSize: '13px', 
                          fontWeight: 800,
                          flexShrink: 0
                        }}>Q{i+1}</span>
                        <p style={{ fontSize: '17px', fontWeight: 600, color: '#1D1D1F', lineHeight: 1.4 }}>{q.question}</p>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                        {q.options.map((opt, oi) => (
                          <div key={oi} style={{ 
                            padding: '12px 16px', 
                            borderRadius: '12px', 
                            border: '1px solid #D2D2D7', 
                            fontSize: '15px', 
                            background: oi === q.correct ? '#EAFAF1' : 'white',
                            color: oi === q.correct ? '#1D1D1F' : '#1D1D1F',
                            borderColor: oi === q.correct ? '#34C759' : '#D2D2D7',
                            fontWeight: oi === q.correct ? 600 : 400
                          }}>
                            {String.fromCharCode(65 + oi)}. {opt}
                          </div>
                        ))}
                      </div>
                      <div style={{ padding: '1rem 1.25rem', background: 'white', borderRadius: '12px', border: '1px solid #D2D2D7', fontSize: '14px', color: '#6E6E73' }}>
                        <strong style={{ color: '#34C759' }}>Explanation:</strong> {q.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN — Sticky Info */}
          <div style={{ position: 'sticky', top: '7rem' }}>
            <div style={{ padding: '2.5rem', background: 'white', borderRadius: '32px', border: '1px solid #D2D2D7', boxShadow: '0 20px 40px rgba(0,0,0,0.04)' }}>
              
              {/* Plan Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '2rem' }}>
                {(Object.entries(plans) as [string, any][]).map(([key, p]) => (
                  <button 
                    key={key} 
                    onClick={() => setSelectedPlan(key as any)}
                    style={{
                      padding: '1.25rem',
                      borderRadius: '16px',
                      border: '2px solid',
                      borderColor: selectedPlan === key ? '#0071E3' : '#D2D2D7',
                      background: selectedPlan === key ? '#F5F5F7' : 'white',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontSize: '15px', fontWeight: 700, color: '#1D1D1F' }}>{p.days}</span>
                      <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1D1D1F' }}>₹{p.price}</span>
                    </div>
                    <div style={{ fontSize: '13px', color: '#6E6E73' }}>{p.label}</div>
                  </button>
                ))}
              </div>

              <div style={{ marginBottom: '2rem' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                   <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>₹{plan.price}</span>
                   <span style={{ fontSize: '15px', color: '#86868B', textDecoration: 'line-through' }}>₹{course.originalPrice}</span>
                   <span style={{ fontSize: '13px', fontWeight: 700, color: '#34C759' }}>Save ₹{course.originalPrice - plan.price}</span>
                 </div>
                 <Link href={`/dashboard/course/${course.slug}`}>
                   <button className="btn-primary" style={{ width: '100%', height: '56px', borderRadius: '28px', fontSize: '17px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                     <Zap size={18} /> Access Full Course
                   </button>
                 </Link>
                 <Link href={`/demo/${course.slug}`}>
                    <button className="btn-outline" style={{ width: '100%', height: '56px', borderRadius: '28px', border: '1px solid #D2D2D7', background: 'white', color: '#1D1D1F', marginTop: '12px', fontSize: '16px' }}>
                      Take Free Demo
                    </button>
                 </Link>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '1px solid #D2D2D7', paddingTop: '2rem' }}>
                 {[
                   { icon: <ShieldCheck size={18} />, text: 'Instant access after payment' },
                   { icon: <Users size={18} />, text: 'Join 10,000+ candidates' },
                   { icon: <Clock size={18} />, text: '24/7 Mobile access' }
                 ].map((i, idx) => (
                   <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', color: '#6E6E73', fontWeight: 500 }}>
                     <span style={{ color: '#0071E3' }}>{i.icon}</span>
                     {i.text}
                   </div>
                 ))}
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
               <Link href="/faq" style={{ fontSize: '14px', color: '#86868B', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                 <HelpCircle size={14} /> Need help choosing a plan?
               </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
