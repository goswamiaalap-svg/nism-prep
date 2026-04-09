'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Mail, Lock, ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

type Mode = 'login' | 'register';

interface Props { mode?: Mode }

import { signIn } from 'next-auth/react';

export default function AuthPage({ mode = 'login' }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const isLogin = mode === 'login';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Attempt credentials login
    const result = await signIn('credentials', {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    if (result?.error) {
      toast.error(result.error);
      setLoading(false);
    } else {
      toast.success(isLogin ? 'Welcome back!' : 'Account created!');
      router.push('/dashboard');
    }
  };

  const handleGoogleLogin = () => {
    signIn('google', { callbackUrl: '/dashboard' });
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#F5F5F7',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '1000px',
        width: '100%',
        background: 'white',
        borderRadius: '30px',
        display: 'flex',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.06)',
        border: '1px solid #D2D2D7'
      }}>
        
        {/* Left Side: Information/Visual */}
        <div style={{
          flex: 1,
          background: '#0071E3',
          padding: '4rem 3rem',
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '2.5rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '60%', height: '60%', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', borderRadius: '50%' }} />
          
          <div>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
              <div style={{ width: '2.5rem', height: '2.5rem', background: 'white', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BookOpen size={20} color="#0071E3" />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.02em' }}>NISMaster</span>
            </Link>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem' }}>
              Your journey to <br />certification starts here.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '17px', lineHeight: 1.6 }}>
              Join 10,000+ students and get instant access to the most comprehensive NISM question bank.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
             {[
               { icon: <ShieldCheck size={20} />, text: 'Verified 2026 Content' },
               { icon: <ShieldCheck size={20} />, text: 'Expert Case Studies' },
               { icon: <ShieldCheck size={20} />, text: 'Mobile-First Experience' }
             ].map((f, i) => (
               <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px', fontWeight: 500 }}>
                 <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{f.icon}</div>
                 {f.text}
               </div>
             ))}
          </div>
        </div>

        {/* Right Side: Form */}
        <div style={{
          flex: 1.2,
          padding: '4rem 3.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '8px' }}>
              {isLogin ? 'Welcome back' : 'Create an account'}
            </h1>
            <p style={{ color: '#6E6E73', fontSize: '15px' }}>
              {isLogin ? 'Enter your credentials to access your dashboard.' : 'Sign up to start your NISM preparation journey.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {!isLogin && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#1D1D1F' }}>Full Name</label>
                <input
                  type="text"
                  placeholder="Abishek Goswami"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required={!isLogin}
                  className="input-field-light"
                />
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#1D1D1F' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#86868B' }} />
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                  className="input-field-light"
                  style={{ paddingLeft: '48px' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#1D1D1F' }}>Password</label>
                {isLogin && <Link href="#" style={{ fontSize: '13px', color: '#0071E3', fontWeight: 500, textDecoration: 'none' }}>Forgot password?</Link>}
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#86868B' }} />
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                  className="input-field-light"
                  style={{ paddingLeft: '48px', paddingRight: '48px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#86868B' }}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ height: '52px', borderRadius: '26px', fontSize: '16px', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              {loading ? 'Processing...' : <>{isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} /></>}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.5rem 0' }}>
            <div style={{ flex: 1, height: '1px', background: '#D2D2D7' }} />
            <span style={{ fontSize: '13px', color: '#86868B', fontWeight: 500 }}>or continue with</span>
            <div style={{ flex: 1, height: '1px', background: '#D2D2D7' }} />
          </div>

          <button
            onClick={handleGoogleLogin}
            style={{
              width: '100%',
              height: '52px',
              borderRadius: '26px',
              border: '1px solid #D2D2D7',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontSize: '15px',
              fontWeight: 600,
              color: '#1D1D1F'
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#F5F5F7'}
            onMouseLeave={e => e.currentTarget.style.background = 'white'}
          >
            <img src="https://authjs.dev/img/providers/google.svg" alt="Google" style={{ width: '18px' }} />
            Continue with Google
          </button>

          <p style={{ marginTop: '2.5rem', textAlign: 'center', fontSize: '14px', color: '#6E6E73' }}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <Link href={isLogin ? '/register' : '/login'} style={{ color: '#0071E3', fontWeight: 600, textDecoration: 'none' }}>
              {isLogin ? 'Sign up for free' : 'Log in here'}
            </Link>
          </p>

          <p style={{ marginTop: 'auto', textAlign: 'center', fontSize: '12px', color: '#86868B' }}>
            By continuing, you agree to NISMaster's <Link href="/terms" style={{ color: '#1D1D1F' }}>Terms of Service</Link> and <Link href="/privacy" style={{ color: '#1D1D1F' }}>Privacy Policy</Link>.
          </p>
        </div>
      </div>

      <style>{`
        .input-field-light {
          width: 100%;
          height: 52px;
          padding: 0 20px;
          border-radius: 12px;
          border: 1px solid #D2D2D7;
          background: #FBFBFD;
          font-size: 15px;
          color: #1D1D1F;
          outline: none;
          transition: all 0.2s;
        }
        .input-field-light:focus {
          border-color: #0071E3;
          background: white;
          box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.1);
        }
      `}</style>
    </div>
  );
}
