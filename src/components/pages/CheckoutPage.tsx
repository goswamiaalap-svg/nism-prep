'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle, Tag, Zap, Shield, Clock, ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import { courses } from '@/lib/data/courses';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface Props { courseId: string; plan: string }

const planMap: Record<string, { label: string; days: number; planType: string }> = {
  '15': { label: '15-Day Access', days: 15, planType: 'PLAN_15' },
  '30': { label: '30-Day Access', days: 30, planType: 'PLAN_30' },
  '90': { label: '90-Day Access', days: 90, planType: 'PLAN_90' },
};

const coupons: Record<string, number> = {
  'NISM50': 50,
  'FIRST20': 20,
  'CLEAR25': 25,
  'STUDENT10': 10,
};

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPageComponent({ courseId, plan }: Props) {
  const router = useRouter();
  const course = courses.find(c => c.id === courseId);
  const planInfo = planMap[plan] || planMap['30'];
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    // Load Razorpay Script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  if (!course) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', background: '#F5F5F7' }}>
        <div style={{ fontSize: '3rem' }}>🔍</div>
        <h2 style={{ fontWeight: 700, color: '#1D1D1F' }}>Course not found</h2>
        <Link href="/courses"><button className="btn-primary">Browse Courses</button></Link>
      </div>
    );
  }

  const basePrice = plan === '15' ? course.price15 : plan === '90' ? course.price90 : course.price30;
  const discountAmount = Math.round(basePrice * discount / 100);
  const finalPrice = basePrice - discountAmount;
  const gst = Math.round(finalPrice * 0.18);
  const total = finalPrice + gst;

  const applyCoupon = () => {
    const upper = coupon.toUpperCase().trim();
    if (coupons[upper]) {
      setDiscount(coupons[upper]);
      setCouponApplied(true);
      toast.success(`Coupon applied! ${coupons[upper]}% off`);
    } else {
      toast.error('Invalid coupon code');
    }
  };

  const handlePayment = async () => {
    if (!window.Razorpay) {
      toast.error('Razorpay SDK failed to load. Please check your connection.');
      return;
    }

    const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!key) {
      toast.error('Razorpay Public Key is missing. Check your environment variables.');
      console.error('MISSING: NEXT_PUBLIC_RAZORPAY_KEY_ID');
      return;
    }

    setProcessing(true);

    try {
      // 1. Create Razorpay Order
      const res = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total,
          receipt: `rcpt_${Date.now()}`
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to create order on server');
      }

      const order = await res.json();

      // 2. Open Razorpay Modal
      const options = {
        key: key,
        amount: order.amount,
        currency: order.currency,
        name: 'NISMaster',
        description: `Preparation for ${course.title}`,
        order_id: order.id,
        handler: async (response: any) => {
          // 3. Verify Payment with Server
          try {
            const verifyRes = await fetch('/api/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                userId: 'mock-user-id', 
                courseId: course.id,
                planType: planInfo.planType,
                amount: total * 100,
                planDays: planInfo.days,
                email: 'student@example.com', 
                name: 'Abishek Goswami' 
              }),
            });

            const result = await verifyRes.json();

            if (result.success) {
              toast.success('🎉 Access Granted! Redirecting...');
              router.push(`/checkout/success?paymentId=${response.razorpay_payment_id}&courseSlug=${course.slug}&courseName=${encodeURIComponent(course.title)}`);
            } else {
              toast.error(result.error || 'Verification failed');
              setProcessing(false);
            }
          } catch (err) {
            toast.error('Verification failed. Use help button.');
            setProcessing(false);
          }
        },
        prefill: {
          name: 'Abishek Goswami',
          email: 'student@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#0071E3'
        },
        modal: {
          ondismiss: () => setProcessing(false)
        },
        retry: {
          enabled: false
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error: any) {
      console.error('Payment sequence error:', error);
      toast.error(error.message || 'Failed to initiate payment. Please try again.');
      setProcessing(false);
    }
  };

  return (
    <div style={{ paddingTop: '5.5rem', minHeight: '100vh', background: '#F5F5F7', paddingBottom: '5rem' }}>
      <div className="container-custom" style={{ maxWidth: '1000px', paddingTop: '2.5rem' }}>
        
        {/* Breadcrumbs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#86868B', marginBottom: '1.5rem' }}>
          <span>Home</span>
          <ChevronRight size={12} />
          <span>Checkout</span>
          <ChevronRight size={12} />
          <span style={{ color: '#1D1D1F', fontWeight: 500 }}>{course.title}</span>
        </div>

        <div style={{ marginBottom: '2.5rem' }}>
          <div className="section-tag" style={{ color: '#0071E3', fontWeight: 700 }}>💳 Secure Checkout</div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 700, marginTop: '8px', color: '#1D1D1F' }}>Complete Your Enrollment</h1>
          <p style={{ color: '#6E6E73', fontSize: '17px', marginTop: '8px' }}>One step away from accessing premium NISM study materials.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2rem', alignItems: 'flex-start' }}>

          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Course Summary Card */}
            <div className="card" style={{ padding: '2rem', background: 'white' }}>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#86868B', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>Your Selected Course</div>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ width: '4.5rem', height: '4.5rem', background: '#F5F5F7', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #D2D2D7' }}>
                   <BookOpen size={30} color="#0071E3" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '1.25rem', marginBottom: '8px', color: '#1D1D1F' }}>{course.title}</div>
                  <div style={{ color: '#6E6E73', fontSize: '15px' }}>
                    {planInfo.label} • Comprehensive Question Bank • Verified Explanations
                  </div>
                </div>
              </div>
            </div>

            {/* Coupon Card */}
            <div className="card" style={{ padding: '2rem', background: 'white' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                 <Tag size={18} color="#34C759" /> 
                 <span style={{ fontWeight: 600, fontSize: '15px' }}>Redeem Coupon Code</span>
               </div>
               <div style={{ display: 'flex', gap: '0.75rem' }}>
                 <input 
                   type="text" 
                   value={coupon}
                   onChange={e => setCoupon(e.target.value.toUpperCase())}
                   disabled={couponApplied}
                   placeholder="Enter code (e.g. NISM50)"
                   style={{
                     flex: 1,
                     padding: '12px 18px',
                     borderRadius: '12px',
                     border: '1px solid #D2D2D7',
                     background: '#FBFBFD',
                     fontSize: '15px',
                     outline: 'none'
                   }}
                 />
                 <button 
                   onClick={applyCoupon}
                   disabled={couponApplied || !coupon}
                   style={{
                     background: couponApplied ? '#E5E5EA' : '#0071E3',
                     color: couponApplied ? '#86868B' : 'white',
                     padding: '12px 24px',
                     borderRadius: '12px',
                     border: 'none',
                     fontWeight: 600,
                     cursor: 'pointer'
                   }}
                 >
                   {couponApplied ? 'Applied' : 'Apply'}
                 </button>
               </div>
               {couponApplied && (
                 <div style={{ marginTop: '1rem', background: '#EBF4FF', border: '1px solid #D2D2D7', borderRadius: '10px', padding: '10px 15px', color: '#0071E3', fontSize: '13px', fontWeight: 600 }}>
                   🎉 Awesome! You just saved ₹{discountAmount} with this code.
                 </div>
               )}
            </div>

            {/* Payment Trust */}
            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', opacity: 0.6, marginTop: '1rem' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}><Shield size={14} color="#34C759" /> SSL SSL SECURE</div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}><CheckCircle size={14} color="#34C759" /> RAZORPAY VERIFIED</div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}><Clock size={14} color="#34C759" /> INSTANT ACCESS</div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div style={{ position: 'sticky', top: '7rem' }}>
            <div className="pricing-card" style={{ padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', color: '#1D1D1F' }}>Order Summary</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px' }}>
                  <span style={{ color: '#6E6E73' }}>Plan Price</span>
                  <span style={{ fontWeight: 600 }}>₹{basePrice}</span>
                </div>
                {couponApplied && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px' }}>
                    <span style={{ color: '#34C759' }}>Coupon Discount</span>
                    <span style={{ color: '#34C759', fontWeight: 600 }}>-₹{discountAmount}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px' }}>
                  <span style={{ color: '#6E6E73' }}>GST (18%)</span>
                  <span>₹{gst}</span>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #D2D2D7', margin: '1.5rem 0 1.5rem' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
                <span style={{ color: '#1D1D1F', fontWeight: 600, fontSize: '17px' }}>Total Amount</span>
                <div style={{ textAlign: 'right' }}>
                   <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1D1D1F', lineHeight: 1 }}>₹{total}</div>
                </div>
              </div>

              <button 
                onClick={handlePayment}
                disabled={processing}
                className="btn-primary" 
                style={{ width: '100%', height: '54px', borderRadius: '27px', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
              >
                {processing ? 'Processing...' : <><Zap size={18} /> Pay via Razorpay</>}
              </button>

              <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                <p style={{ fontSize: '13px', color: '#86868B' }}>
                   By proceeding, you agree to our <Link href="/terms" style={{ color: '#0071E3', textDecoration: 'none' }}>Terms & Conditions</Link>
                </p>
              </div>
            </div>
            
            <div style={{ marginTop: '1rem', padding: '1rem', border: '1px solid #D2D2D7', borderRadius: '14px', background: 'white', display: 'flex', alignItems: 'center', gap: '10px' }}>
               <Clock size={16} color="#0071E3" />
               <span style={{ fontSize: '13px', color: '#6E6E73' }}>Your access will expire in <strong>{planInfo.days} days</strong>.</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
