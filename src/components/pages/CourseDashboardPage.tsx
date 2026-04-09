'use client';
import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  FileText, 
  ChevronDown, 
  BarChart2, 
  Clock, 
  Award,
  User,
  Home,
  GraduationCap,
  Layers,
  Target,
  Zap,
  Menu,
  X,
  Trophy,
  MessageCircle
} from 'lucide-react';
import { Course, sampleQuestions } from '@/lib/data/courses';
import * as Progress from '@radix-ui/react-progress';

import QuizEngine from '@/components/ui/QuizEngine';
import ChapterNotes from '@/components/course/ChapterNotes';


interface Props { course: Course }

type View = 'overview' | 'notes' | 'quiz' | 'mock-test' | 'ask-doubt';

interface TestPaperData {
  id: string;
  name: string;
  paperNumber: number;
  totalQuestions: number;
  totalMarks: number;
  durationMins: number;
  passingMarks: number;
  negativeMarking: boolean;
  isGrandMock: boolean;
}

export default function CourseDashboardPage({ course }: Props) {
  const [view, setView] = useState<View>('overview');
  const [currentChapter, setCurrentChapter] = useState(0);
  const [progress] = useState(25);
  const [expandedChapter, setExpandedChapter] = useState<number | null>(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [testPapers, setTestPapers] = useState<TestPaperData[]>([]);

  // Fetch test papers from DB
  useEffect(() => {
    const slug = (course as any).slug;
    if (!slug) return;
    fetch(`/api/test-papers/${slug}`)
      .then(r => r.json())
      .then(data => {
        if (data.testPapers) setTestPapers(data.testPapers);
      })
      .catch(() => {/* silently fallback to static list */});
  }, [(course as any).slug]);

  // Computed test paper lists
  const regularMocks = testPapers.filter(p => !p.isGrandMock).sort((a, b) => a.paperNumber - b.paperNumber);
  const grandMock = testPapers.find(p => p.isGrandMock);

  const activeChapter = course.chapters[currentChapter];
  
  const activeChapterTitle = useMemo(() => {
    if (!activeChapter) return '';
    if (typeof activeChapter === 'string') return activeChapter;
    return activeChapter.title;
  }, [activeChapter]);

  const activeChapterNotes = useMemo(() => {
    if (!activeChapter) return undefined;
    const noteContent = (activeChapter as any).notes || (activeChapter as any).content;
    if (noteContent) return noteContent;
    if (course.notes && activeChapterTitle) return course.notes[activeChapterTitle];
    return undefined;
  }, [activeChapter, course.notes, activeChapterTitle]);

  const chapterQuestions = useMemo(() => {
    const all = (course as any).allQuestions || sampleQuestions[course.id] || [];
    return all.filter((q: any) => q.chapter === activeChapterTitle || q.chapterTitle === activeChapterTitle);
  }, [course, activeChapterTitle]);

  const toggleChapter = (idx: number) => {
    setExpandedChapter(expandedChapter === idx ? null : idx);
  };

  const navTo = (v: View, chIdx: number) => {
    setView(v);
    setCurrentChapter(chIdx);
    setExpandedChapter(chIdx);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F5F7', position: 'relative' }}>
      
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{
          position: 'fixed',
          top: '16px',
          left: '16px',
          zIndex: 200,
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          background: 'white',
          border: '1px solid #E5E5EA',
          display: 'none',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        }}
        className="mobile-menu-btn"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* ─── SIDEBAR ─── */}
      <aside style={{
        width: '280px',
        minWidth: '280px',
        background: '#FAFAFA',
        borderRight: '1px solid #E5E5EA',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh',
        zIndex: 50,
        transition: 'transform 0.3s ease',
        transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
      }}>
        {/* ─ Logo & Course Info ─ */}
        <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid #ECECEE' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', marginBottom: '20px' }}>
            <div style={{
              width: '28px', height: '28px',
              background: 'linear-gradient(135deg, #0071E3, #5856D6)',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,113,227,0.2)',
            }}>
              <GraduationCap size={14} color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: '15px', color: '#1D1D1F', letterSpacing: '-0.3px' }}>NISMaster</span>
          </Link>

          <div style={{ marginBottom: '12px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#1D1D1F', lineHeight: '1.3', marginBottom: '8px' }}>
              {course.title}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Progress.Root style={{
                flex: 1, background: '#E5E5EA', borderRadius: '10px', height: '5px', overflow: 'hidden'
              }} value={progress}>
                <Progress.Indicator style={{
                  background: 'linear-gradient(90deg, #0071E3, #5856D6)',
                  width: `${progress}%`, height: '100%',
                  transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
                  borderRadius: '10px',
                }} />
              </Progress.Root>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#0071E3' }}>{progress}%</span>
            </div>
          </div>
        </div>

        {/* ─ Navigation ─ */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
          {/* Course Overview Button */}
          <button 
            onClick={() => setView('overview')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 14px',
              borderRadius: '10px',
              background: view === 'overview' ? '#EBF4FF' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: view === 'overview' ? '#0071E3' : '#424245',
              fontSize: '13px',
              fontWeight: 600,
              textAlign: 'left',
              margin: '0 0 4px',
              transition: 'all 0.15s',
            }}
          >
            <Home size={16} /> Course Overview
          </button>

          {/* Chapter List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', marginTop: '4px' }}>
            {course.chapters.map((chapter, i) => {
              const title = typeof chapter === 'string' ? chapter : chapter.title;
              const isExpanded = expandedChapter === i;
              const isActive = currentChapter === i && view !== 'overview' && view !== 'mock-test';

              return (
                <div key={i}>
                  {/* Chapter Header */}
                  <button
                    onClick={() => {
                      toggleChapter(i);
                      navTo('notes', i);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 14px',
                      border: 'none',
                      borderRadius: '10px',
                      background: isActive ? '#0071E3' : 'transparent',
                      cursor: 'pointer',
                      color: isActive ? 'white' : '#424245',
                      fontSize: '13px',
                      fontWeight: 600,
                      textAlign: 'left',
                      transition: 'all 0.15s',
                    }}
                  >
                    <div style={{
                      width: '22px', height: '22px',
                      borderRadius: '6px',
                      background: isActive ? 'rgba(255,255,255,0.2)' : '#ECECEE',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '10px', fontWeight: 800, flexShrink: 0,
                      color: isActive ? 'white' : '#86868B',
                    }}>
                      {i + 1}
                    </div>
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {title}
                    </span>
                    <ChevronDown size={14} style={{
                      transition: 'transform 0.2s',
                      transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)',
                      opacity: 0.5,
                      flexShrink: 0,
                    }} />
                  </button>

                  {/* Sub-items */}
                  {isExpanded && (
                    <div style={{
                      padding: '4px 0 4px 46px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '2px',
                      animation: 'slideDown 0.2s ease',
                    }}>
                      {[
                        { id: 'notes' as View, label: 'Study Notes', icon: <FileText size={13} /> },
                        { id: 'quiz' as View, label: 'Chapter Quiz', icon: <BarChart2 size={13} /> }
                      ].map((item) => {
                        const subActive = view === item.id && currentChapter === i;
                        return (
                          <button
                            key={item.id}
                            onClick={() => navTo(item.id, i)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              padding: '7px 12px',
                              border: 'none',
                              borderRadius: '8px',
                              background: subActive ? '#F0F0F2' : 'transparent',
                              fontSize: '12px',
                              color: subActive ? '#0071E3' : '#86868B',
                              fontWeight: subActive ? 600 : 500,
                              cursor: 'pointer',
                              textAlign: 'left',
                              width: '100%',
                              transition: 'all 0.15s',
                            }}
                          >
                            {item.icon} {item.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mock Test Button */}
          <div style={{ padding: '12px 4px' }}>
            <button 
              onClick={() => setView('mock-test')}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '12px',
                background: view === 'mock-test' ? 'linear-gradient(135deg, #0071E3, #5856D6)' : 'linear-gradient(135deg, #0071E3, #0077ED)',
                color: 'white',
                border: 'none',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(0,113,227,0.25)',
                transition: 'all 0.2s',
              }}
            >
              <Award size={16} /> Take Full Mock Test
            </button>
          </div>
        </div>

        {/* ─ User Footer ─ */}
        <div style={{ padding: '14px 16px', borderTop: '1px solid #ECECEE', background: '#FAFAFA' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '10px',
              background: 'linear-gradient(135deg, #E5E5EA, #D2D2D7)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <User size={15} color="#6E6E73" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#1D1D1F' }}>Demo Student</div>
              <div style={{ fontSize: '10px', color: '#86868B' }}>Instant Access</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ─── MAIN CONTENT ─── */}
      <main style={{
        flex: 1,
        padding: '32px 40px',
        height: '100vh',
        overflowY: 'auto',
        background: '#F5F5F7',
      }}>
        <div style={{ maxWidth: '920px', margin: '0 auto' }}>
          
          {/* ═══ OVERVIEW ═══ */}
          {view === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Welcome Banner */}
              <div style={{
                background: 'linear-gradient(135deg, #0071E3, #5856D6)',
                borderRadius: '24px',
                padding: '36px 40px',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-40px',
                  right: '-40px',
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                }} />
                <div style={{
                  position: 'absolute',
                  bottom: '-60px',
                  right: '80px',
                  width: '160px',
                  height: '160px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.04)',
                }} />
                
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ fontSize: '11px', fontWeight: 600, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>
                    Welcome to your course
                  </div>
                  <h1 style={{ fontSize: '28px', fontWeight: 800, margin: '0 0 8px', letterSpacing: '-0.5px', color: 'white', lineHeight: '1.2' }}>
                    {course.title}
                  </h1>
                  <p style={{ fontSize: '14px', opacity: 0.8, margin: 0, maxWidth: '500px' }}>
                    {course.description?.slice(0, 120)}...
                  </p>
                </div>
              </div>

              {/* Stats Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                {[
                  { label: 'Study Chapters', value: course.chapters.length, icon: <Layers size={20} />, color: '#0071E3', bg: '#EBF4FF' },
                  { label: 'Mock Tests', value: course.testPapers, icon: <Target size={20} />, color: '#34C759', bg: '#E8F9EE' },
                  { label: 'Progress', value: `${progress}%`, icon: <Zap size={20} />, color: '#FF9500', bg: '#FFF5E6' }
                ].map((stat) => (
                  <div key={stat.label} style={{
                    background: 'white',
                    padding: '24px',
                    borderRadius: '20px',
                    border: '1px solid #E5E5EA',
                    transition: 'all 0.2s',
                  }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '12px',
                      background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: stat.color, marginBottom: '14px',
                    }}>
                      {stat.icon}
                    </div>
                    <div style={{ fontSize: '28px', fontWeight: 800, color: '#1D1D1F', letterSpacing: '-0.5px' }}>{stat.value}</div>
                    <div style={{ fontSize: '13px', color: '#86868B', fontWeight: 500, marginTop: '2px' }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div style={{ background: 'white', padding: '28px', borderRadius: '20px', border: '1px solid #E5E5EA' }}>
                <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '16px', color: '#1D1D1F' }}>Quick Actions</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <button
                    onClick={() => navTo('notes', 0)}
                    style={{
                      padding: '20px',
                      borderRadius: '16px',
                      background: '#F5F5F7',
                      border: '1px solid transparent',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#EDEDF0'; e.currentTarget.style.borderColor = '#D2D2D7'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#F5F5F7'; e.currentTarget.style.borderColor = 'transparent'; }}
                  >
                    <FileText size={22} color="#0071E3" style={{ marginBottom: '10px' }} />
                    <div style={{ fontWeight: 700, color: '#1D1D1F', fontSize: '14px' }}>Read Study Notes</div>
                    <div style={{ fontSize: '12px', color: '#86868B', marginTop: '2px' }}>Download PDF summaries</div>
                  </button>
                  <button
                    onClick={() => setView('ask-doubt')}
                    style={{
                      padding: '20px',
                      borderRadius: '16px',
                      background: '#F5F5F7',
                      border: '1px solid transparent',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#EDEDF0'; e.currentTarget.style.borderColor = '#D2D2D7'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#F5F5F7'; e.currentTarget.style.borderColor = 'transparent'; }}
                  >
                    <MessageCircle size={22} color="#5856D6" style={{ marginBottom: '10px' }} />
                    <div style={{ fontWeight: 700, color: '#1D1D1F', fontSize: '14px' }}>Ask a Doubt</div>
                    <div style={{ fontSize: '12px', color: '#86868B', marginTop: '2px' }}>AI-powered doubt solving</div>
                  </button>
                  <button
                    onClick={() => navTo('quiz', 0)}
                    style={{
                      padding: '20px',
                      borderRadius: '16px',
                      background: '#F5F5F7',
                      border: '1px solid transparent',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#EDEDF0'; e.currentTarget.style.borderColor = '#D2D2D7'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#F5F5F7'; e.currentTarget.style.borderColor = 'transparent'; }}
                  >
                    <BarChart2 size={22} color="#34C759" style={{ marginBottom: '10px' }} />
                    <div style={{ fontWeight: 700, color: '#1D1D1F', fontSize: '14px' }}>Practice Quiz</div>
                    <div style={{ fontSize: '12px', color: '#86868B', marginTop: '2px' }}>Test your knowledge</div>
                  </button>
                  <button
                    onClick={() => setView('mock-test')}
                    style={{
                      padding: '20px',
                      borderRadius: '16px',
                      background: '#F5F5F7',
                      border: '1px solid transparent',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#EDEDF0'; e.currentTarget.style.borderColor = '#D2D2D7'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#F5F5F7'; e.currentTarget.style.borderColor = 'transparent'; }}
                  >
                    <Award size={22} color="#FF9500" style={{ marginBottom: '10px' }} />
                    <div style={{ fontWeight: 700, color: '#1D1D1F', fontSize: '14px' }}>Full Mock Exam</div>
                    <div style={{ fontSize: '12px', color: '#86868B', marginTop: '2px' }}>100Q simulation test</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ═══ NOTES ═══ */}
          {view === 'notes' && (
            <ChapterNotes 
              notes={activeChapterNotes || null}
              chapterId={(activeChapter as any).id || `ch-${currentChapter}`}
              courseSlug={course.slug}
              chapterTitle={activeChapterTitle}
              chapterNumber={currentChapter + 1}
            />
          )}

          {/* ═══ ASK DOUBT ═══ */}
          {view === 'ask-doubt' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#1D1D1F', margin: 0, letterSpacing: '-0.5px' }}>💬 Ask a Doubt</h1>
                <p style={{ color: '#86868B', marginTop: '6px', fontSize: '14px' }}>Get instant AI-powered answers to your NISM exam questions</p>
              </div>
              <div style={{ background: 'white', borderRadius: '20px', border: '1px solid #E5E5EA', padding: '32px', textAlign: 'center', minHeight: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
                <div style={{ fontSize: '60px' }}>🤖</div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#1D1D1F', margin: 0 }}>AI Doubt Solver</h3>
                <p style={{ color: '#86868B', fontSize: '14px', maxWidth: '400px', lineHeight: '1.6' }}>Ask any concept from your NISM syllabus. Our AI tutor will explain it with examples and point you to the exact chapter.</p>
                <div style={{ width: '100%', maxWidth: '560px', display: 'flex', gap: '12px', marginTop: '8px' }}>
                  <input
                    type="text"
                    placeholder="e.g. What is NAV and how is it calculated?"
                    style={{ flex: 1, padding: '14px 18px', borderRadius: '14px', border: '2px solid #E5E5EA', fontSize: '14px', outline: 'none', fontFamily: 'inherit' }}
                  />
                  <button style={{ padding: '14px 24px', borderRadius: '14px', background: 'linear-gradient(135deg, #0071E3, #5856D6)', color: 'white', border: 'none', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>Ask</button>
                </div>
                <p style={{ fontSize: '12px', color: '#86868B', marginTop: 0 }}>✨ Powered by Claude AI • Exam-focused answers</p>
              </div>
            </div>
          )}

          {/* ═══ QUIZ ═══ */}
          {view === 'quiz' && (
            <QuizEngine 
              questions={chapterQuestions} 
              chapterTitle={activeChapterTitle}
              onComplete={(score) => console.log('Quiz score:', score)}
            />
          )}

          {/* ═══ MOCK TEST ═══ */}
          {view === 'mock-test' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#1D1D1F', margin: 0, letterSpacing: '-0.5px' }}>📝 Mock Tests</h1>
                <p style={{ color: '#86868B', marginTop: '6px', fontSize: '14px' }}>10 exam-level tests • Chapter-balanced questions • Full syllabus coverage</p>
              </div>

              {/* Mocks 1-9 */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {(regularMocks.length > 0 ? regularMocks : Array.from({ length: 9 }, (_, i) => ({
                  id: `static-${i}`, name: `Mock Test ${i + 1}`, paperNumber: i + 1,
                  totalQuestions: 50, totalMarks: 50, durationMins: 60, passingMarks: 25,
                  negativeMarking: false, isGrandMock: false
                }))).map((paper, i) => (
                  <div key={paper.id || i} style={{
                    background: 'white',
                    padding: '18px 24px',
                    borderRadius: '16px',
                    border: '1px solid #E5E5EA',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#0071E3'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,113,227,0.08)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#E5E5EA'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '12px',
                      background: '#F5F5F7', color: '#1D1D1F',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 800, fontSize: '15px', flexShrink: 0
                    }}>
                      {paper.paperNumber}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '15px', fontWeight: 700, color: '#1D1D1F' }}>{paper.name}</div>
                      <div style={{ fontSize: '12px', color: '#86868B', display: 'flex', gap: '10px', marginTop: '3px' }}>
                        <span>{paper.totalQuestions} Questions</span><span>•</span>
                        <span>{paper.durationMins} min</span><span>•</span>
                        <span>{paper.totalMarks} Marks</span>
                        {paper.negativeMarking && <><span>•</span><span style={{ color: '#FF9500' }}>-0.25 marking</span></>}
                      </div>
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#86868B', minWidth: '72px', textAlign: 'center' }}>— / {paper.totalMarks}</div>
                    <button style={{
                      padding: '9px 22px',
                      borderRadius: '12px',
                      background: '#0071E3',
                      color: 'white',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: '13px',
                      cursor: 'pointer',
                    }}>
                      Start
                    </button>
                  </div>
                ))}
              </div>

              {/* Grand Mock */}
              <div style={{
                background: 'linear-gradient(135deg, #1D1D1F, #2C2C2E)',
                padding: '24px',
                borderRadius: '20px',
                border: '2px solid #FFD700',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                cursor: 'pointer',
                boxShadow: '0 8px 32px rgba(255,215,0,0.15)',
              }}>
                <div style={{
                  width: '52px', height: '52px', borderRadius: '14px',
                  background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '24px', flexShrink: 0
                }}>🏆</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '17px', fontWeight: 800, color: 'white' }}>{grandMock?.name || 'Grand Mock Test'}</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginTop: '4px' }}>
                    Full Exam Simulation — {grandMock?.totalQuestions || 100} Questions • {grandMock?.durationMins || 120} min • {grandMock?.totalMarks || 100} Marks
                  </div>
                  <div style={{ fontSize: '12px', color: '#FFD700', marginTop: '4px', fontWeight: 600 }}>
                    Covers all chapters • Final exam readiness • Pass: {grandMock?.passingMarks || 50}/{grandMock?.totalMarks || 100}
                  </div>
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.5)', minWidth: '72px', textAlign: 'center' }}>— / {grandMock?.totalMarks || 100}</div>
                <button style={{
                  padding: '11px 24px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                  color: '#1D1D1F',
                  border: 'none',
                  fontWeight: 800,
                  fontSize: '13px',
                  cursor: 'pointer',
                }}>
                  Start
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Sidebar Animation */}
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 200px; }
        }
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
