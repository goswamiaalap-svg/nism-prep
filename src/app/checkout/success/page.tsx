'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CheckCircle, ArrowRight, Download, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import Link from 'next/link';

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);
  const paymentId = searchParams.get('paymentId');
  const courseSlug = searchParams.get('courseSlug') || 'nism-va';
  const courseName = searchParams.get('courseName') || 'NISM Series V-A: Mutual Fund Distributors';

  useEffect(() => {
    // 🎉 Fire confetti
    if (typeof window !== 'undefined') {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0071E3', '#34C759', '#FF9500']
      });
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push(`/checkout/onboarding?courseSlug=${courseSlug}`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router, courseSlug]);

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#F5F5F7', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '2rem' 
    }}>
      <div style={{ 
        maxWidth: '500px', 
        width: '100%', 
        background: 'white', 
        borderRadius: '24px', 
        padding: '3rem', 
        textAlign: 'center', 
        boxShadow: '0 10px 40px rgba(0,0,0,0.06)',
        border: '1px solid #D2D2D7'
      }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          background: '#34C759', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          margin: '0 auto 2rem',
          boxShadow: '0 0 20px rgba(52, 199, 89, 0.3)'
        }}>
          <CheckCircle size={40} color="white" />
        </div>

        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem', color: '#1D1D1F' }}>
          Payment Successful!
        </h1>
        <p style={{ color: '#6E6E73', fontSize: '17px', lineHeight: 1.6, marginBottom: '2rem' }}>
          Welcome to <span style={{ color: '#1D1D1F', fontWeight: 600 }}>{courseName}</span>. Your 30-day access has been activated.
        </p>

        <div style={{ 
          background: '#F5F5F7', 
          borderRadius: '16px', 
          padding: '1.25rem', 
          marginBottom: '2rem',
          textAlign: 'left'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '13px', color: '#86868B' }}>Transaction ID</span>
            <span style={{ fontSize: '13px', color: '#1D1D1F', fontWeight: 600 }}>{paymentId || 'TXN_MOCK_12345'}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '13px', color: '#86868B' }}>Status</span>
            <span style={{ fontSize: '13px', color: '#34C759', fontWeight: 600 }}>Completed</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link href={`/checkout/onboarding?courseSlug=${courseSlug}`} style={{ width: '100%' }}>
            <button className="btn-primary" style={{ width: '100%', padding: '14px', borderRadius: '30px', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              Let's Set Up Your Plan <ArrowRight size={18} />
            </button>
          </Link>
          
          <button style={{ 
            background: 'transparent', 
            border: 'none', 
            color: '#6E6E73', 
            fontSize: '14px', 
            fontWeight: 500,
            cursor: 'pointer'
          }}>
            Redirecting in {countdown} seconds...
          </button>
        </div>

        <div style={{ borderTop: '1px solid #F5F5F7', marginTop: '2.5rem', paddingTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
          <button style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#86868B', cursor: 'pointer' }}>
            <Download size={14} /> Receipt
          </button>
          <button style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#86868B', cursor: 'pointer' }}>
            <Share2 size={14} /> Share
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F5F5F7' }}>Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
