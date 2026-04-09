'use client';
import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Clock, CheckCircle, Star, Filter, Search, ArrowRight, ChevronRight } from 'lucide-react';
import { courses } from '@/lib/data/courses';

type Filter = 'all' | 'nism' | 'insurance' | 'bestseller' | 'new';

export default function CoursesPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = courses.filter((c) => {
    const matchesFilter =
      activeFilter === 'all' ||
      (activeFilter === 'nism' && c.category === 'nism') ||
      (activeFilter === 'insurance' && c.category === 'insurance') ||
      (activeFilter === 'bestseller' && c.badge === 'bestseller') ||
      (activeFilter === 'new' && c.badge === 'new');

    const matchesSearch = searchQuery === '' ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.series.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const filters: { key: Filter; label: string; count: number }[] = [
    { key: 'all', label: 'All Courses', count: courses.length },
    { key: 'nism', label: 'NISM Series', count: courses.filter(c => c.category === 'nism').length },
    { key: 'insurance', label: 'Insurance (IC)', count: courses.filter(c => c.category === 'insurance').length },
    { key: 'bestseller', label: '🏆 Bestsellers', count: courses.filter(c => c.badge === 'bestseller').length },
    { key: 'new', label: '✨ New', count: courses.filter(c => c.badge === 'new').length },
  ];

  return (
    <div style={{ paddingTop: '4rem', minHeight: '100vh', background: '#FFFFFF' }}>
      {/* Header */}
      <div style={{
        background: '#FBFBFD',
        borderBottom: '1px solid #D2D2D7',
        padding: '4rem 0 3rem',
      }}>
        <div className="container-custom">
          <div className="hero-badge" style={{ 
            margin: '0 0 1.25rem', 
            background: 'white', 
            border: '1px solid #D2D2D7', 
            color: '#1D1D1F',
            fontSize: '13px',
            padding: '6px 16px',
            borderRadius: '20px',
            width: 'fit-content'
          }}>
            <span style={{ width: '6px', height: '6px', background: '#0071E3', borderRadius: '50%', display: 'inline-block', marginRight: '8px' }} />
            NISM & Insurance Modules
          </div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 3.5rem)', fontWeight: 800, marginBottom: '1rem', color: '#1D1D1F', letterSpacing: '-0.02em' }}>
            Master the Markets.
          </h1>
          <p style={{ color: '#6E6E73', fontSize: '1.25rem', maxWidth: '600px', marginBottom: '2.5rem', lineHeight: 1.5 }}>
            Comprehensive preparation for 30+ certification exams. Updated for the 2026 syllabus.
          </p>

          {/* Search */}
          <div style={{ position: 'relative', maxWidth: '500px' }}>
            <Search size={20} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#86868B' }} />
            <input
              type="text"
              placeholder="Search by series or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                height: '56px',
                padding: '0 1.5rem 0 3.5rem',
                borderRadius: '16px',
                border: '1px solid #D2D2D7',
                background: 'white',
                fontSize: '16px',
                color: '#1D1D1F',
                outline: 'none',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
              }}
              id="course-search"
            />
          </div>
        </div>
      </div>

      <div className="container-custom" style={{ paddingTop: '3rem', paddingBottom: '6rem' }}>
        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              style={{
                padding: '10px 20px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: activeFilter === f.key ? 'none' : '1px solid #D2D2D7',
                background: activeFilter === f.key ? '#0071E3' : 'white',
                color: activeFilter === f.key ? 'white' : '#1D1D1F',
              }}
            >
              {f.label} <span style={{ opacity: 0.7, fontWeight: 400, marginLeft: '4px' }}>{f.count}</span>
            </button>
          ))}
        </div>

        {/* Results grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {filtered.map((course) => (
            <div key={course.id} style={{ 
              background: 'white', 
              borderRadius: '24px', 
              padding: '2rem', 
              border: '1px solid #D2D2D7', 
              transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column'
            }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <span style={{ 
                  fontSize: '12px', 
                  fontWeight: 700, 
                  color: course.category === 'nism' ? '#0071E3' : '#FF9500', 
                  background: course.category === 'nism' ? '#EBF4FF' : '#FFF4E5', 
                  padding: '4px 10px', 
                  borderRadius: '6px' 
                }}>
                  {course.series}
                </span>
                {course.badge && (
                  <span style={{ 
                    fontSize: '12px', 
                    fontWeight: 700, 
                    color: '#FF9500' 
                  }}>
                    🏆 {course.badge.toUpperCase()}
                  </span>
                )}
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1rem', minHeight: '3rem', lineHeight: 1.4 }}>{course.title}</h3>
              
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                 <div style={{ fontSize: '13px', color: '#6E6E73', display: 'flex', alignItems: 'center', gap: '4px' }}>
                   <CheckCircle size={14} color="#34C759" /> {course.totalQuestions}+ Questions
                 </div>
                 <div style={{ fontSize: '13px', color: '#6E6E73', display: 'flex', alignItems: 'center', gap: '4px' }}>
                   <CheckCircle size={14} color="#34C759" /> {course.testPapers} Mock Tests
                 </div>
              </div>

              {/* Feature badges */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#0071E3', background: '#EBF4FF', padding: '4px 10px', borderRadius: '6px' }}>550+ Questions</span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#34C759', background: '#ECFDF5', padding: '4px 10px', borderRadius: '6px' }}>10 Mock Papers</span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#FF9500', background: '#FFF4E5', padding: '4px 10px', borderRadius: '6px' }}>Grand Mock</span>
              </div>

              <div style={{ marginTop: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                   <span style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1D1D1F' }}>₹{course.price30}</span>
                   <span style={{ fontSize: '1rem', color: '#86868B', textDecoration: 'line-through' }}>₹{course.originalPrice}</span>
                   <span style={{ fontSize: '12px', fontWeight: 700, color: '#34C759' }}>Save ₹{course.originalPrice - course.price30}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                   <Link href={`/dashboard/course/${course.slug}`}>
                     <button className="btn-primary" style={{ width: '100%', fontSize: '14px', height: '44px' }}>Access Course</button>
                   </Link>
                   <Link href={`/demo/${course.slug}`}>
                     <button className="btn-outline" style={{ width: '100%', fontSize: '14px', height: '44px', border: '1px solid #D2D2D7', background: 'white', color: '#1D1D1F' }}>Free Demo</button>
                   </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '6rem 0', color: '#6E6E73' }}>
            <BookOpen size={64} style={{ margin: '0 auto 1.5rem', opacity: 0.2 }} />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '0.5rem' }}>No modules found</h2>
            <p>Try searching for a different course or clearing your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
