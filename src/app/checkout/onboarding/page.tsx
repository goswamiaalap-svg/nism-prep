'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, Calendar, Clock, Target, Rocket } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [examDate, setExamDate] = useState('');
  const [studyHours, setStudyHours] = useState('2');

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
    else router.push('/dashboard/course/nism-va');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F5F5F7', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ maxWidth: '500px', width: '100%', background: 'white', borderRadius: '30px', padding: '3rem', boxShadow: '0 20px 60px rgba(0,0,0,0.08)', position: 'relative', overflow: 'hidden' }}>
        
        {/* Progress Bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: '#E5E5EA' }}>
           <div style={{ width: `${(step/4) * 100}%`, height: '100%', background: '#0071E3', transition: 'width 0.4s ease' }} />
        </div>

        {step === 1 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', background: '#EBF4FF', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
               <Rocket color="#0071E3" size={32} />
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1D1D1F', marginBottom: '1rem' }}>Welcome to NISMaster!</h1>
            <p style={{ color: '#6E6E73', fontSize: '16px', lineHeight: 1.6, marginBottom: '2.5rem' }}>
              We're excited to help you pass your exam. Let's set up a personalized study plan in 30 seconds.
            </p>
            <button className="btn-primary" onClick={nextStep} style={{ width: '100%', padding: '14px', borderRadius: '30px' }}>Let's Start →</button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0071E3', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', marginBottom: '1rem' }}>
               <Calendar size={16} /> Step 2 of 4
            </div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1rem' }}>When is your exam date?</h1>
            <p style={{ color: '#6E6E73', fontSize: '15px', marginBottom: '1.5rem' }}>Setting a date helps us pace your preparation correctly.</p>
            <input 
              type="date" 
              value={examDate}
              onChange={e => setExamDate(e.target.value)}
              style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #D2D2D7', fontSize: '16px', marginBottom: '2rem' }}
            />
            <button className="btn-primary" onClick={nextStep} style={{ width: '100%', padding: '14px', borderRadius: '30px' }}>Next Step</button>
          </div>
        )}

        {step === 3 && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0071E3', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', marginBottom: '1rem' }}>
               <Clock size={16} /> Step 3 of 4
            </div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1rem' }}>How many hours per day?</h1>
            <p style={{ color: '#6E6E73', fontSize: '15px', marginBottom: '1.5rem' }}>Be realistic about your daily commitment.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
               {['1 Hour', '2 Hours', '3 Hours', '4+ Hours'].map((h) => (
                 <button 
                   key={h} 
                   onClick={() => setStudyHours(h)}
                   style={{ 
                     padding: '12px', 
                     borderRadius: '12px', 
                     border: studyHours === h ? '2px solid #0071E3' : '1px solid #D2D2D7', 
                     background: studyHours === h ? '#EBF4FF' : 'white',
                     color: studyHours === h ? '#0071E3' : '#1D1D1F',
                     fontWeight: 600,
                     cursor: 'pointer'
                   }}
                 >
                   {h}
                 </button>
               ))}
            </div>
            <button className="btn-primary" onClick={nextStep} style={{ width: '100%', padding: '14px', borderRadius: '30px' }}>Final Step</button>
          </div>
        )}

        {step === 4 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', background: '#D1FAE5', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
               <Target color="#34C759" size={32} />
            </div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1rem' }}>Your Study Schedule is Ready!</h1>
            <div style={{ background: '#F5F5F7', padding: '1.5rem', borderRadius: '18px', textAlign: 'left', marginBottom: '2rem' }}>
               <div style={{ marginBottom: '12px' }}>
                  <div style={{ fontSize: '12px', color: '#86868B' }}>Target Score</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#34C759' }}>85% (Distinction)</div>
               </div>
               <div style={{ marginBottom: '12px' }}>
                  <div style={{ fontSize: '12px', color: '#86868B' }}>Recommended Velocity</div>
                  <div style={{ fontSize: '15px', fontWeight: 600 }}>2 Chapters per day</div>
               </div>
               <div>
                  <div style={{ fontSize: '12px', color: '#86868B' }}>Estimated Readiness</div>
                  <div style={{ fontSize: '15px', fontWeight: 600 }}>12 Days from today</div>
               </div>
            </div>
            <button className="btn-primary" onClick={nextStep} style={{ width: '100%', padding: '14px', borderRadius: '30px' }}>Go to Dashboard</button>
          </div>
        )}

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
           <button onClick={() => router.push('/dashboard/course/nism-va')} style={{ background: 'none', border: 'none', color: '#86868B', fontSize: '13px', cursor: 'pointer', textDecoration: 'underline' }}>Skip for now</button>
        </div>
      </div>
    </div>
  );
}
