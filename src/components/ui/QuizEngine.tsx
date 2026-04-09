'use client';
import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, ChevronRight, RotateCcw, Award, Check } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Props {
  questions: Question[];
  chapterTitle: string;
  onComplete: (score: number) => void;
}

export default function QuizEngine({ questions, chapterTitle, onComplete }: Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60 * 15); // 15 mins for quiz

  const q = questions[currentIdx];

  // Timer
  useEffect(() => {
    if (finished) return;
    const timer = setInterval(() => setTimeLeft(prev => prev > 0 ? prev - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, [finished]);

  const handleSelect = (idx: number) => {
    if (showAnswer) return;
    setSelected(idx);
    setShowAnswer(true);
    if (idx === q.correct) setScore(prev => prev + 1);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelected(null);
      setShowAnswer(false);
    } else {
      setFinished(true);
      onComplete(score);
    }
  };

  if (questions.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem', background: '#FBFBFD', borderRadius: '24px', border: '1px solid #D2D2D7' }}>
         <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1rem' }}>No Quiz Available</h2>
         <p style={{ color: '#6E6E73' }}>Questions for "{chapterTitle}" are still being added to the database.</p>
      </div>
    );
  }

  if (finished) {
    return (
      <div style={{ background: 'white', padding: '3rem', borderRadius: '24px', border: '1px solid #D2D2D7', textAlign: 'center' }}>
         <div style={{ width: '80px', height: '80px', background: '#EAFAF1', color: '#34C759', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', margin: '0 auto 1.5rem' }}>
            <Award size={40} />
         </div>
         <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Quiz Completed!</h2>
         <p style={{ color: '#6E6E73', marginBottom: '2rem' }}>You scored {score} out of {questions.length} questions correctly.</p>
         
         <div style={{ padding: '2rem', background: '#F5F5F7', borderRadius: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div>
               <div style={{ fontSize: '13px', fontWeight: 700, color: '#86868B', textTransform: 'uppercase', marginBottom: '6px' }}>Accuracy</div>
               <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1D1D1F' }}>{Math.round((score/questions.length)*100)}%</div>
            </div>
            <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#86868B', textTransform: 'uppercase', marginBottom: '6px' }}>Questions</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1D1D1F' }}>{questions.length}</div>
            </div>
             <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#86868B', textTransform: 'uppercase', marginBottom: '6px' }}>Status</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: score/questions.length >= 0.7 ? '#34C759' : '#FF3B30' }}>
                  {score/questions.length >= 0.7 ? 'PASSED' : 'RETRY'}
                </div>
            </div>
         </div>

         <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
             <button onClick={() => window.location.reload()} style={{ height: '48px', padding: '0 24px', borderRadius: '24px', border: '1px solid #D2D2D7', background: 'white', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <RotateCcw size={16} /> Retake Quiz
             </button>
             <button className="btn-primary" style={{ height: '48px', padding: '0 24px', borderRadius: '24px' }}>Continue Learning</button>
         </div>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ background: 'white', padding: '2rem 3rem', borderRadius: '24px', border: '1px solid #D2D2D7', minHeight: '80vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
         <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
               <span style={{ fontSize: '13px', fontWeight: 700, color: '#0071E3', background: '#EBF4FF', padding: '4px 10px', borderRadius: '6px' }}>
                 Q {currentIdx + 1} of {questions.length}
               </span>
               <span style={{ fontSize: '14px', color: '#6E6E73' }}>• {chapterTitle}</span>
            </div>
         </div>
         <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: timeLeft < 60 ? '#FF3B30' : '#1D1D1F' }}>{formatTime(timeLeft)}</div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#86868B', textTransform: 'uppercase' }}>Time Left</div>
         </div>
      </div>

      <div style={{ marginBottom: '3rem' }}>
         <p style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1D1D1F', lineHeight: 1.5, marginBottom: '2.5rem' }}>
           {q.question}
         </p>

         <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {q.options.map((opt, i) => {
              let border = '1.5px solid #D2D2D7';
              let background = 'white';
              let icon = null;

              if (showAnswer) {
                if (i === q.correct) {
                  border = '1.5px solid #34C759';
                  background = '#EAFAF1';
                  icon = <CheckCircle size={16} color="#34C759" />;
                } else if (i === selected) {
                  border = '1.5px solid #FF3B30';
                  background = '#FFF5F5';
                  icon = <XCircle size={16} color="#FF3B30" />;
                }
              } else if (selected === i) {
                border = '1.5px solid #0071E3';
                background = '#F5F5F7';
              }

              return (
                <button
                  key={i}
                  disabled={showAnswer}
                  onClick={() => handleSelect(i)}
                  style={{
                    width: '100%',
                    padding: '1.25rem 1.5rem',
                    textAlign: 'left',
                    borderRadius: '16px',
                    border: border,
                    background: background,
                    cursor: showAnswer ? 'default' : 'pointer',
                    fontSize: '16px',
                    color: '#1D1D1F',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 0.2s',
                    fontWeight: showAnswer && i === q.correct ? 700 : 500
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '14px', fontWeight: 700, color: '#86868B', width: '20px' }}>{String.fromCharCode(65 + i)}</span>
                    {opt}
                  </div>
                  {icon}
                </button>
              );
            })}
         </div>
      </div>

      {showAnswer && (
        <div style={{ background: '#F5F5F7', padding: '1.5rem 2rem', borderRadius: '18px', border: '1px solid #D2D2D7', marginBottom: '2rem', animation: 'fadeIn 0.3s' }}>
           <h4 style={{ margin: '0 0 10px', color: '#1D1D1F', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <AlertCircle size={18} color="#0071E3" /> Explanation
           </h4>
           <p style={{ color: '#6E6E73', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>{q.explanation}</p>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #F5F5F7', paddingTop: '2rem' }}>
         <button
            onClick={handleNext}
            disabled={!showAnswer}
            style={{
              padding: '0 2rem',
              height: '56px',
              borderRadius: '28px',
              border: 'none',
              background: !showAnswer ? '#D2D2D7' : '#0071E3',
              color: 'white',
              fontSize: '17px',
              fontWeight: 600,
              cursor: !showAnswer ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.2s'
            }}
         >
            {currentIdx === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            <ChevronRight size={18} />
         </button>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function AlertCircle({ size, color, className }: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  );
}
