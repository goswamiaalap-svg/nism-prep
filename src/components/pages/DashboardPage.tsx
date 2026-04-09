'use client';
import { useState } from 'react';
import Link from 'next/link';
import { 
  BarChart2, 
  BookOpen, 
  Clock, 
  Award, 
  ChevronRight, 
  Zap, 
  TrendingUp, 
  Calendar,
  Layers,
  Search,
  Bell
} from 'lucide-react';
import { courses } from '@/lib/data/courses';

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const myCourses = courses.slice(0, 3); // Mock: User has 3 active courses

  return (
    <div style={{ minHeight: '100vh', background: '#FBFBFD', paddingTop: '5rem' }}>
      <div className="container-custom">
        
        {/* Header Section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1D1D1F', letterSpacing: '-0.02em', margin: 0 }}>
              Welcome back, Candidate.
            </h1>
            <p style={{ color: '#6E6E73', fontSize: '1.1rem', marginTop: '8px' }}>
              You have 3 active modules. Today is a great day to practice.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
             <button style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'white', border: '1px solid #D2D2D7', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <Bell size={20} color="#1D1D1F" />
             </button>
             <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#0071E3', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '18px' }}>
                JD
             </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          {[
            { label: 'Overall Progress', value: '42%', icon: <TrendingUp size={20} />, color: '#0071E3', bg: '#EBF4FF' },
            { label: 'Avg. Mock Score', value: '74%', icon: <Award size={20} />, color: '#34C759', bg: '#EAFAF1' },
            { label: 'Study Streak', value: '12 Days', icon: <Zap size={20} />, color: '#FF9500', bg: '#FFF4E5' },
            { label: 'Exams Booked', value: '2', icon: <Calendar size={20} />, color: '#AF52DE', bg: '#F5EFFF' },
          ].map((stat, i) => (
            <div key={i} style={{ background: 'white', padding: '1.75rem', borderRadius: '24px', border: '1px solid #D2D2D7', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: stat.bg, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                {stat.icon}
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1D1D1F' }}>{stat.value}</div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#86868B', marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Active Courses */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1D1D1F', margin: 0 }}>My Active Modules</h2>
            <Link href="/courses" style={{ color: '#0071E3', fontWeight: 600, fontSize: '15px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Browse More <ChevronRight size={16} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '1.5rem' }}>
            {myCourses.map((course) => (
              <div key={course.id} style={{ background: 'white', border: '1px solid #D2D2D7', borderRadius: '24px', padding: '2rem', transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                   <span style={{ fontSize: '12px', fontWeight: 700, color: '#0071E3', background: '#EBF4FF', padding: '4px 10px', borderRadius: '6px' }}>{course.series}</span>
                   <span style={{ fontSize: '12px', color: '#86868B', fontWeight: 600 }}>Expires in 27 days</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1.5rem', lineHeight: 1.4 }}>{course.title}</h3>
                
                <div style={{ marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>
                    <span style={{ color: '#1D1D1F' }}>Progress</span>
                    <span style={{ color: '#0071E3' }}>65%</span>
                  </div>
                  <div style={{ height: '8px', background: '#F5F5F7', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '65%', height: '100%', background: '#0071E3', borderRadius: '4px' }} />
                  </div>
                </div>

                <Link href={`/dashboard/course/${course.slug}`}>
                  <button className="btn-primary" style={{ width: '100%', height: '52px', borderRadius: '12px', fontSize: '16px' }}>
                    Continue Studying
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Performance */}
        <div style={{ background: 'white', borderRadius: '24px', border: '1px solid #D2D2D7', padding: '2.5rem' }}>
           <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1.5rem' }}>Recent Test Performance</h3>
           <div style={{ color: '#6E6E73', fontSize: '15px' }}>
             {[
               { test: 'Mock Test #04', course: 'Mutual Fund Distributors', score: '78/100', status: 'Passed', date: '2 hours ago' },
               { test: 'Chapter 03 Quiz', course: 'Equity Derivatives', score: '18/20', status: 'Passed', date: 'Yesterday' },
               { test: 'Mock Test #12', course: 'Research Analyst', score: '62/100', status: 'Failed', date: '3 days ago' },
             ].map((row, i) => (
               <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '1rem 0', borderBottom: i < 2 ? '1px solid #F5F5F7' : 'none' }}>
                 <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#F5F5F7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '1rem' }}>
                   <Layers size={18} color="#86868B" />
                 </div>
                 <div style={{ flex: 1 }}>
                   <div style={{ fontWeight: 700, color: '#1D1D1F' }}>{row.test}</div>
                   <div style={{ fontSize: '13px' }}>{row.course}</div>
                 </div>
                 <div style={{ textAlign: 'right', marginRight: '2rem' }}>
                   <div style={{ fontWeight: 700, color: '#1D1D1F' }}>{row.score}</div>
                   <div style={{ fontSize: '12px', color: row.status === 'Passed' ? '#34C759' : '#FF3B30', fontWeight: 700 }}>{row.status.toUpperCase()}</div>
                 </div>
                 <div style={{ fontSize: '13px', color: '#86868B', minWidth: '100px', textAlign: 'right' }}>{row.date}</div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
