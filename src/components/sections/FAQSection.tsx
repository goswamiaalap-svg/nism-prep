'use client';
import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: 'How does the free demo work?',
    answer: 'The free demo gives you instant access to a 20-question sample mock test with no registration required. You can experience the real exam interface including the timer, navigation panel, and instant result analysis.',
  },
  {
    question: 'Are the questions updated for the 2026 syllabus?',
    answer: 'Yes! All our question banks are strictly mapped to the latest NISM and IRDAI 2026 examination syllabus. We update our content monthly to reflect any changes in regulatory requirements.',
  },
  {
    question: 'What is the NISMaster Success Guarantee?',
    answer: 'While we don\'t guarantee a pass, 94% of our students clear their exams on the first attempt by practicing at least 80% of our mock tests. Our data shows that candidates who achieve 70%+ in our simulations almost always clear the real exam.',
  },
  {
    question: 'Which payment methods do you support?',
    answer: 'We support all major Indian payment methods through Razorpay, including UPI (GPay, PhonePe, Paytm), Credit/Debit cards, Net Banking, and popular Wallets.',
  },
  {
    question: 'How long do I get access to the course?',
    answer: 'Depending on your choice, we offer 15-day, 30-day, and 90-day access plans. Your access starts immediately after a successful payment and expires automatically after the chosen period.',
  },
  {
    question: 'Can I use NISMaster on my phone?',
    answer: 'Absolutely. NISMaster is fully optimized for mobile browsers and can be installed as a PWA (Progressive Web App) on your Android or iOS home screen for a native app-like experience.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section" id="faq" style={{ background: '#FFFFFF' }}>
      <div className="container-custom">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)', fontWeight: 700, color: '#1D1D1F', marginBottom: '1rem' }}>
            Frequently Asked Questions
          </h2>
          <p style={{ color: '#6E6E73', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Everything you need to know about the NISMaster platform.
          </p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              style={{ 
                border: '1px solid #D2D2D7', 
                borderRadius: '16px', 
                overflow: 'hidden',
                background: openIndex === i ? '#FBFBFD' : 'white',
                transition: 'all 0.2s'
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{
                  width: '100%',
                  padding: '1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <span style={{ fontSize: '1rem', fontWeight: 600, color: '#1D1D1F' }}>{faq.question}</span>
                <ChevronDown 
                  size={20} 
                  color="#86868B" 
                  style={{ 
                    transform: openIndex === i ? 'rotate(180deg)' : 'none', 
                    transition: 'transform 0.3s ease' 
                  }} 
                />
              </button>
              {openIndex === i && (
                <div style={{ padding: '0 1.5rem 1.5rem', color: '#6E6E73', fontSize: '15px', lineHeight: 1.6 }}>
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '12px', 
            background: '#F5F5F7', 
            padding: '1rem 2rem', 
            borderRadius: '100px',
            color: '#1D1D1F',
            fontSize: '14px',
            fontWeight: 500
          }}>
            <MessageCircle size={18} color="#0071E3" />
            Still have questions? <a href="mailto:support@nismaster.in" style={{ color: '#0071E3', fontWeight: 700, textDecoration: 'none' }}>Email our support team</a>
          </div>
        </div>
      </div>
    </section>
  );
}
