'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Clock, Flag, RotateCcw, ChevronLeft, ChevronRight, CheckCircle, XCircle, AlertTriangle, Trophy, BarChart2, ArrowRight, Lock } from 'lucide-react';
import { Course } from '@/lib/data/courses';
import { formatTime } from '@/lib/utils';
import toast from 'react-hot-toast';

interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  chapter: string;
}

interface Props {
  course: Course;
  questions: Question[];
  isDemo?: boolean;
}

type QStatus = 'unanswered' | 'answered' | 'marked';

interface ExamState {
  answers: (number | null)[];
  statuses: QStatus[];
  submitted: boolean;
  score: number | null;
}

const DEMO_QUESTIONS_COUNT = 20;
const FULL_EXAM_DURATION = 2 * 60 * 60;
const DEMO_DURATION = 20 * 60;

function expandQuestions(base: Question[], target: number): Question[] {
  if (base.length === 0) return [];
  const expanded: Question[] = [];
  for (let i = 0; i < target; i++) {
    expanded.push({ ...base[i % base.length] });
  }
  return expanded;
}

export default function ExamPage({ course, questions: rawQuestions, isDemo = false }: Props) {
  const examQuestions = isDemo
    ? expandQuestions(rawQuestions, Math.min(DEMO_QUESTIONS_COUNT, rawQuestions.length || DEMO_QUESTIONS_COUNT))
    : expandQuestions(rawQuestions, course.totalQuestions > 100 ? 100 : rawQuestions.length || 100);

  const total = examQuestions.length || (isDemo ? 20 : 100);
  const duration = isDemo ? DEMO_DURATION : FULL_EXAM_DURATION;

  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [state, setState] = useState<ExamState>({
    answers: new Array(total).fill(null),
    statuses: new Array(total).fill('unanswered'),
    submitted: false,
    score: null,
  });
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const timerWarning = timeLeft <= 5 * 60;
  const timerDanger = timeLeft <= 60;

  useEffect(() => {
    if (state.submitted) return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft, state.submitted]);

  const handleSubmit = useCallback(() => {
    if (state.submitted) return;
    let correct = 0, wrong = 0;
    state.answers.forEach((ans, i) => {
      if (ans === null) return;
      if (examQuestions[i] && ans === examQuestions[i].correct) correct++;
      else wrong++;
    });
    const rawScore = correct - wrong * 0.25;
    const score = Math.max(0, (rawScore / total) * 100);
    setState(prev => ({ ...prev, submitted: true, score }));
    setShowSubmitModal(false);
    toast.success('Test submitted successfully!');
  }, [state.answers, state.submitted, examQuestions, total]);

  const selectAnswer = (optIndex: number) => {
    if (state.submitted) return;
    setState(prev => {
      const answers = [...prev.answers];
      const statuses = [...prev.statuses];
      answers[currentQ] = optIndex;
      statuses[currentQ] = 'answered';
      return { ...prev, answers, statuses };
    });
  };

  const markForReview = () => {
    if (state.submitted) return;
    setState(prev => {
      const statuses = [...prev.statuses];
      statuses[currentQ] = statuses[currentQ] === 'marked' ? (prev.answers[currentQ] !== null ? 'answered' : 'unanswered') : 'marked';
      return { ...prev, statuses };
    });
  };

  const clearResponse = () => {
    if (state.submitted) return;
    setState(prev => {
      const answers = [...prev.answers];
      const statuses = [...prev.statuses];
      answers[currentQ] = null;
      statuses[currentQ] = 'unanswered';
      return { ...prev, answers, statuses };
    });
  };

  const answeredCount = state.answers.filter(a => a !== null).length;
  const markedCount = state.statuses.filter(s => s === 'marked').length;
  const currentQuestion = examQuestions[currentQ];
  const passScore = 60;
  const isPassed = state.score !== null && state.score >= passScore;

  // ── RESULTS SCREEN ──
  if (state.submitted && state.score !== null) {
    const correctCount = state.answers.filter((a, i) => examQuestions[i] && a === examQuestions[i].correct).length;
    const wrongCount = state.answers.filter((a, i) => examQuestions[i] && a !== null && a !== examQuestions[i].correct).length;
    const skipped = state.answers.filter(a => a === null).length;

    return (
      <div style={{ minHeight: '100vh', paddingTop: '4rem', paddingBottom: '4rem', background: '#F5F5F7' }}>
        <div className="container-custom" style={{ maxWidth: '860px', paddingTop: '3rem' }}>
          {/* Result Card */}
          <div style={{
            textAlign: 'center',
            padding: '3rem 2rem',
            background: 'white',
            borderRadius: '32px',
            border: `2px solid ${isPassed ? '#34C759' : '#FF3B30'}20`,
            marginBottom: '2rem',
            boxShadow: '0 10px 40px rgba(0,0,0,0.04)',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
              {isPassed ? '🎉' : '📚'}
            </div>
            <div style={{
              fontSize: 'clamp(3rem, 8vw, 5rem)',
              fontWeight: 900,
              color: isPassed ? '#34C759' : '#FF3B30',
              lineHeight: 1,
              marginBottom: '0.5rem',
            }}>
              {state.score.toFixed(1)}%
            </div>
            <div style={{
              display: 'inline-block',
              padding: '0.4rem 1.5rem',
              borderRadius: '999px',
              background: isPassed ? '#ECFDF5' : '#FEF2F2',
              border: `1px solid ${isPassed ? '#34C759' : '#FF3B30'}30`,
              color: isPassed ? '#059669' : '#DC2626',
              fontWeight: 800,
              fontSize: '1rem',
              letterSpacing: '0.05em',
              marginBottom: '1rem',
            }}>
              {isPassed ? '✓ PASSED' : '✗ NEEDS IMPROVEMENT'}
            </div>
            <p style={{ color: '#86868B', fontSize: '0.9rem' }}>
              {isDemo ? 'Demo Test' : 'Full Mock Test'} — {course.title}
            </p>
          </div>

          {/* Score Breakdown */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            {[
              { label: 'Correct', value: correctCount, color: '#34C759', bg: '#ECFDF5' },
              { label: 'Wrong', value: wrongCount, color: '#FF3B30', bg: '#FEF2F2' },
              { label: 'Skipped', value: skipped, color: '#FF9500', bg: '#FFF7ED' },
              { label: 'Attempted', value: answeredCount, color: '#0071E3', bg: '#EBF4FF' },
            ].map((s) => (
              <div key={s.label} style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: '20px',
                border: '1px solid #E5E5EA',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: s.color }}>{s.value}</div>
                <div style={{ color: '#86868B', fontSize: '0.85rem', marginTop: '4px', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Negative marking note */}
          <div style={{
            padding: '1rem 1.25rem',
            background: '#FFF7ED',
            border: '1px solid #FBBF2420',
            borderRadius: '16px',
            marginBottom: '2rem',
            fontSize: '0.85rem',
            color: '#92400E'
          }}>
            <strong style={{ color: '#B45309' }}>Negative Marking Applied:</strong> Each wrong answer deducts 0.25 marks. Correct: +{correctCount} | Wrong: -{(wrongCount * 0.25).toFixed(2)} | Net: {Math.max(0, correctCount - wrongCount * 0.25).toFixed(2)}/{total}
          </div>

          {/* Answer Review */}
          <h2 style={{ fontWeight: 800, fontSize: '1.35rem', marginBottom: '1.5rem', color: '#1D1D1F' }}>Answer Review</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {examQuestions.map((q, i) => {
              const userAns = state.answers[i];
              const isCorrect = userAns === q.correct;
              const isSkipped = userAns === null;
              return (
                <div key={i} style={{
                  padding: '1.5rem',
                  background: 'white',
                  borderRadius: '20px',
                  border: `1px solid ${isSkipped ? '#E5E5EA' : isCorrect ? '#34C75930' : '#FF3B3030'}`,
                }}>
                  <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <span style={{
                      flexShrink: 0,
                      width: '1.75rem', height: '1.75rem',
                      background: isSkipped ? '#F5F5F7' : isCorrect ? '#ECFDF5' : '#FEF2F2',
                      borderRadius: '0.4rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.7rem', fontWeight: 800,
                      color: isSkipped ? '#86868B' : isCorrect ? '#059669' : '#DC2626',
                    }}>
                      {i + 1}
                    </span>
                    <p style={{ fontWeight: 600, fontSize: '0.95rem', lineHeight: 1.6, color: '#1D1D1F' }}>{q.question}</p>
                  </div>

                  {/* Options with correct/incorrect highlighting */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.75rem', paddingLeft: '2.5rem' }}>
                    {q.options.map((opt, oi) => {
                      const isThisCorrect = oi === q.correct;
                      const isThisUserAnswer = userAns === oi;
                      let bg = '#F5F5F7';
                      let borderColor = 'transparent';
                      let textColor = '#6E6E73';
                      let fontWt = 400;

                      if (isThisCorrect) {
                        bg = '#ECFDF5'; borderColor = '#34C759'; textColor = '#059669'; fontWt = 600;
                      } else if (isThisUserAnswer && !isThisCorrect) {
                        bg = '#FEF2F2'; borderColor = '#FF3B30'; textColor = '#DC2626'; fontWt = 600;
                      }

                      return (
                        <div key={oi} style={{
                          padding: '8px 12px',
                          borderRadius: '10px',
                          background: bg,
                          border: `1px solid ${borderColor}`,
                          fontSize: '0.85rem',
                          color: textColor,
                          fontWeight: fontWt,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}>
                          <span style={{ fontWeight: 700, minWidth: '16px' }}>{String.fromCharCode(65 + oi)}.</span>
                          {opt}
                          {isThisCorrect && <span style={{ marginLeft: 'auto', fontSize: '0.75rem' }}>✓ Correct</span>}
                          {isThisUserAnswer && !isThisCorrect && <span style={{ marginLeft: 'auto', fontSize: '0.75rem' }}>✗ Your answer</span>}
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ padding: '0.75rem 1rem', background: '#EBF4FF', borderRadius: '10px', fontSize: '0.82rem', color: '#1E40AF', lineHeight: 1.7, marginLeft: '2.5rem' }}>
                    <strong>Explanation:</strong> {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {isDemo ? (
              <>
                <Link href={`/course/${course.slug}`}>
                  <button className="btn-outline" style={{ width: '100%', height: '52px', borderRadius: '14px', border: '1px solid #D2D2D7', background: 'white', color: '#1D1D1F' }}>View Course Details</button>
                </Link>
                <Link href={`/checkout/${course.id}?plan=30`}>
                  <button className="btn-primary" style={{ width: '100%', height: '52px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    🔓 Unlock Full {course.totalQuestions.toLocaleString()}+ Questions
                  </button>
                </Link>
              </>
            ) : (
              <>
                <button onClick={() => window.location.reload()} className="btn-outline" style={{ height: '52px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', border: '1px solid #D2D2D7', background: 'white', color: '#1D1D1F' }}>
                  <RotateCcw size={15} /> Retake Test
                </button>
                <Link href="/dashboard/analytics">
                  <button className="btn-primary" style={{ width: '100%', height: '52px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <BarChart2 size={15} /> View Analytics
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── LOADING ──
  if (!currentQuestion) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', background: '#F5F5F7' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1D1D1F' }}>Loading exam...</div>
        <p style={{ color: '#86868B', fontSize: '0.9rem' }}>
          {isDemo ? 'Free Demo: 20 questions' : `Full exam: ${total} questions`}
        </p>
        <Link href={`/course/${course.slug}`}>
          <button className="btn-outline" style={{ border: '1px solid #D2D2D7', background: 'white', color: '#1D1D1F' }}>← Back to Course</button>
        </Link>
      </div>
    );
  }

  // ── EXAM SCREEN — Light Theme ──
  return (
    <div style={{ minHeight: '100vh', paddingTop: '4rem', background: '#F5F5F7' }}>
      {/* Exam Header Bar */}
      <div style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        height: '4rem',
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid #E5E5EA',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.5rem',
        zIndex: 200,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', maxWidth: '250px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: '#1D1D1F' }}>
            {isDemo && <span style={{ color: '#FF9500', fontWeight: 800, marginRight: '0.4rem', background: '#FFF7ED', padding: '2px 8px', borderRadius: '6px', fontSize: '11px' }}>DEMO</span>}
            {course.title}
          </div>
          <div style={{ color: '#86868B', fontSize: '0.8rem', fontWeight: 500 }}>
            Q {currentQ + 1}/{total}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.4rem',
            fontWeight: 800, fontSize: '1.1rem', fontFamily: 'monospace',
            color: timerDanger ? '#DC2626' : timerWarning ? '#D97706' : '#1D1D1F',
            background: timerDanger ? '#FEF2F2' : timerWarning ? '#FFF7ED' : '#F5F5F7',
            padding: '6px 14px', borderRadius: '10px',
            animation: timerDanger ? 'pulse-red 1s infinite' : 'none',
          }}>
            <Clock size={16} />
            {formatTime(timeLeft)}
          </div>
          <button
            onClick={() => setShowSubmitModal(true)}
            className="btn-primary"
            style={{ fontSize: '0.85rem', padding: '8px 20px', borderRadius: '10px' }}
          >
            Submit
          </button>
        </div>
      </div>

      {/* Locked answers notice */}
      <div style={{
        position: 'fixed',
        top: '4rem', left: 0, right: 0,
        background: '#EBF4FF',
        padding: '8px 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        fontSize: '13px',
        color: '#1E40AF',
        fontWeight: 600,
        zIndex: 199,
        borderBottom: '1px solid #BFDBFE',
      }}>
        <Lock size={14} /> Answers & explanations are locked until you submit the test
      </div>

      {/* Progress bar */}
      <div style={{ position: 'fixed', top: '6.25rem', left: 0, right: 0, height: '3px', background: '#E5E5EA', zIndex: 199 }}>
        <div style={{ width: `${(answeredCount / total) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #0071E3, #34C759)', transition: 'width 0.3s', borderRadius: '0 2px 2px 0' }} />
      </div>

      <div style={{ paddingTop: '3rem', maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem 2rem', display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', alignItems: 'flex-start' }}>

        {/* MAIN EXAM AREA */}
        <div style={{ background: 'white', borderRadius: '24px', padding: '2.5rem', border: '1px solid #E5E5EA', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
          {/* Chapter tag */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ background: '#EBF4FF', color: '#0071E3', fontSize: '12px', fontWeight: 700, padding: '4px 12px', borderRadius: '8px' }}>{currentQuestion.chapter}</span>
            {state.statuses[currentQ] === 'marked' && (
              <span style={{ background: '#FFF7ED', border: '1px solid #FBBF2430', color: '#B45309', fontSize: '12px', fontWeight: 700, padding: '4px 12px', borderRadius: '8px' }}>
                🚩 Marked
              </span>
            )}
          </div>

          {/* Question */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: '12px', color: '#86868B', fontWeight: 700, letterSpacing: '0.05em', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
              QUESTION {currentQ + 1} OF {total}
            </div>
            <p style={{ fontSize: 'clamp(1rem, 2vw, 1.15rem)', fontWeight: 600, lineHeight: 1.7, color: '#1D1D1F' }}>
              {currentQuestion.question}
            </p>
          </div>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            {currentQuestion.options.map((opt, i) => {
              const isSelected = state.answers[currentQ] === i;
              return (
                <button
                  key={i}
                  onClick={() => selectAnswer(i)}
                  style={{
                    textAlign: 'left',
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '16px 20px',
                    borderRadius: '14px',
                    border: `2px solid ${isSelected ? '#0071E3' : '#E5E5EA'}`,
                    background: isSelected ? '#F0F7FF' : '#FBFBFD',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    color: '#1D1D1F',
                  }}
                >
                  <span style={{
                    width: '2.25rem', height: '2.25rem', flexShrink: 0,
                    borderRadius: '50%',
                    border: `2px solid ${isSelected ? '#0071E3' : '#D2D2D7'}`,
                    background: isSelected ? '#0071E3' : 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: '0.85rem',
                    color: isSelected ? 'white' : '#86868B',
                    transition: 'all 0.2s',
                  }}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span style={{ fontSize: '0.95rem', lineHeight: 1.5, fontWeight: isSelected ? 600 : 400 }}>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', borderTop: '1px solid #F5F5F7', paddingTop: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button
                onClick={markForReview}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  padding: '10px 16px',
                  borderRadius: '10px',
                  border: state.statuses[currentQ] === 'marked' ? '1px solid #FBBF24' : '1px solid #E5E5EA',
                  background: state.statuses[currentQ] === 'marked' ? '#FFF7ED' : 'white',
                  color: state.statuses[currentQ] === 'marked' ? '#B45309' : '#6E6E73',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                }}
              >
                <Flag size={14} />
                {state.statuses[currentQ] === 'marked' ? 'Unmark' : 'Mark for Review'}
              </button>
              <button
                onClick={clearResponse}
                style={{
                  padding: '10px 16px',
                  borderRadius: '10px',
                  border: '1px solid #E5E5EA',
                  background: 'white',
                  color: '#86868B',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                }}
              >
                Clear
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button
                onClick={() => setCurrentQ(q => Math.max(0, q - 1))}
                disabled={currentQ === 0}
                style={{
                  padding: '10px 18px', fontSize: '0.85rem',
                  display: 'flex', alignItems: 'center', gap: '0.35rem',
                  borderRadius: '10px', border: '1px solid #E5E5EA',
                  background: 'white', color: '#1D1D1F',
                  cursor: currentQ === 0 ? 'default' : 'pointer',
                  opacity: currentQ === 0 ? 0.4 : 1,
                  fontWeight: 600,
                }}
              >
                <ChevronLeft size={15} /> Prev
              </button>
              {currentQ < total - 1 ? (
                <button
                  onClick={() => setCurrentQ(q => Math.min(total - 1, q + 1))}
                  className="btn-primary"
                  style={{ padding: '10px 20px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.35rem', borderRadius: '10px' }}
                >
                  Next <ChevronRight size={15} />
                </button>
              ) : (
                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="btn-primary"
                  style={{ padding: '10px 20px', fontSize: '0.85rem', borderRadius: '10px', background: '#FF9500' }}
                >
                  Submit Test
                </button>
              )}
            </div>
          </div>
        </div>

        {/* QUESTION NAVIGATION PANEL */}
        <div style={{ position: 'sticky', top: '7.5rem' }}>
          <div style={{ background: 'white', border: '1px solid #E5E5EA', borderRadius: '20px', padding: '1.5rem', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
            <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#1D1D1F', marginBottom: '1rem' }}>
              Question Navigator
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              {[
                { label: 'Answered', color: '#34C759', bg: '#ECFDF5' },
                { label: 'Marked', color: '#FF9500', bg: '#FFF7ED' },
                { label: 'Current', color: '#0071E3', bg: '#EBF4FF' },
              ].map(s => (
                <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '3px', background: s.bg, border: `1.5px solid ${s.color}` }} />
                  <span style={{ fontSize: '11px', color: '#86868B', fontWeight: 500 }}>{s.label}</span>
                </div>
              ))}
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px', marginBottom: '1.25rem' }}>
              {Array.from({ length: total }).map((_, i) => {
                const isCurrent = i === currentQ;
                const status = state.statuses[i];
                let bg = '#F5F5F7';
                let border = 'transparent';
                let color = '#86868B';

                if (isCurrent) { bg = '#EBF4FF'; border = '#0071E3'; color = '#0071E3'; }
                else if (status === 'answered') { bg = '#ECFDF5'; border = '#34C759'; color = '#059669'; }
                else if (status === 'marked') { bg = '#FFF7ED'; border = '#FF9500'; color = '#B45309'; }

                return (
                  <button
                    key={i}
                    onClick={() => setCurrentQ(i)}
                    style={{
                      width: '100%', aspectRatio: '1',
                      borderRadius: '8px',
                      background: bg,
                      border: `1.5px solid ${border}`,
                      color: color,
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            {/* Summary */}
            <div style={{ borderTop: '1px solid #F5F5F7', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { label: 'Answered', value: answeredCount, color: '#34C759' },
                { label: 'Marked', value: markedCount, color: '#FF9500' },
                { label: 'Unanswered', value: total - answeredCount, color: '#86868B' },
              ].map(s => (
                <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ color: '#6E6E73' }}>{s.label}</span>
                  <span style={{ color: s.color, fontWeight: 700 }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {isDemo && (
            <div style={{ marginTop: '1rem', padding: '1.25rem', background: 'white', border: '1px solid #E5E5EA', borderRadius: '20px' }}>
              <p style={{ fontSize: '0.85rem', color: '#B45309', fontWeight: 700, marginBottom: '0.5rem' }}>🔓 Free Demo — {total} Questions</p>
              <p style={{ fontSize: '0.78rem', color: '#86868B', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                Full access: {course.totalQuestions.toLocaleString()}+ questions, {course.testPapers} mock tests
              </p>
              <Link href={`/checkout/${course.id}?plan=30`} style={{ display: 'block' }}>
                <button className="btn-primary" style={{ width: '100%', fontSize: '0.85rem', padding: '10px', borderRadius: '12px' }}>
                  Unlock ₹{course.price30}
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Submit Modal */}
      {showSubmitModal && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 300,
        }} onClick={() => setShowSubmitModal(false)}>
          <div style={{
            background: 'white',
            borderRadius: '24px',
            padding: '2.5rem',
            maxWidth: '420px',
            width: '90%',
            boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>⚠️</div>
              <h3 style={{ fontWeight: 800, fontSize: '1.25rem', marginBottom: '0.5rem', color: '#1D1D1F' }}>Submit Test?</h3>
              <p style={{ color: '#6E6E73', fontSize: '0.95rem', lineHeight: 1.6 }}>
                You have answered <strong style={{ color: '#1D1D1F' }}>{answeredCount}</strong> of <strong style={{ color: '#1D1D1F' }}>{total}</strong> questions.{' '}
                {total - answeredCount > 0 && <span style={{ color: '#B45309' }}>{total - answeredCount} unanswered.</span>}
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <button onClick={() => setShowSubmitModal(false)} style={{ height: '48px', borderRadius: '12px', border: '1px solid #D2D2D7', background: 'white', color: '#1D1D1F', fontWeight: 600, cursor: 'pointer', fontSize: '15px' }}>
                Continue
              </button>
              <button onClick={handleSubmit} className="btn-primary" style={{ height: '48px', borderRadius: '12px', background: '#FF9500', fontSize: '15px' }}>
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .container-custom > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
