'use client';
import Link from 'next/link';
import { Clock, ArrowRight, BookOpen, TrendingUp } from 'lucide-react';

const posts = [
  {
    slug: 'how-to-pass-nism-series-va-first-attempt',
    category: 'Study Guide',
    title: 'How to Pass NISM Series V-A Mutual Fund Exam on First Attempt',
    excerpt: 'Complete strategy guide with chapter-wise weightage, important topics, time management tips, and what to expect on exam day for NISM Series V-A.',
    readTime: '8 min',
    date: 'March 25, 2026',
    featured: true,
    color: '#3B82F6',
  },
  {
    slug: 'nism-series-viii-equity-derivatives-complete-guide',
    category: 'Study Guide',
    title: 'NISM Series VIII Equity Derivatives: Complete 2026 Study Guide',
    excerpt: 'Master equity derivatives concepts — futures, options, strategies, settlement — with this comprehensive guide updated for 2026 exam.',
    readTime: '10 min',
    date: 'March 20, 2026',
    featured: false,
    color: '#10B981',
  },
  {
    slug: 'how-to-register-nism-certification-exam',
    category: 'How-To',
    title: 'How to Register for NISM Certification Exam: Step-by-Step Guide',
    excerpt: 'Complete walkthrough of SEBI NISM registration process, fees, exam centers, and scheduling across India.',
    readTime: '5 min',
    date: 'March 18, 2026',
    featured: false,
    color: '#F59E0B',
  },
  {
    slug: 'nism-negative-marking-strategy',
    category: 'Exam Tips',
    title: 'How to Handle Negative Marking in NISM Exams — Expert Strategy',
    excerpt: 'NISM deducts 0.25 marks for wrong answers. This strategy guide tells you exactly when to attempt and when to skip for maximum score.',
    readTime: '6 min',
    date: 'March 15, 2026',
    featured: false,
    color: '#8B5CF6',
  },
  {
    slug: 'nism-vs-nism-test-in-comparison',
    category: 'Platform Review',
    title: 'NISMaster vs NISMTest.in vs NISMExams.in: Full Comparison 2026',
    excerpt: 'We compare all three major NISM prep platforms on price, question count, features, and UI. The results are clear.',
    readTime: '7 min',
    date: 'March 12, 2026',
    featured: false,
    color: '#EF4444',
  },
  {
    slug: 'ic-38-insurance-exam-preparation-guide',
    category: 'Study Guide',
    title: 'IC-38 IRDAI Insurance Agent Exam: Everything You Need to Know',
    excerpt: 'Complete guide for IC-38 exam prep — syllabus, important topics, exam pattern, and how to clear it with 700+ practice questions.',
    readTime: '9 min',
    date: 'March 10, 2026',
    featured: false,
    color: '#06B6D4',
  },
  {
    slug: 'nism-research-analyst-case-studies',
    category: 'Study Guide',
    title: 'Cracking NISM Series XV Case Studies — 40 Practice Cases Explained',
    excerpt: 'NISM Research Analyst exam has 40 case studies that trip up most candidates. Here\'s how to approach and nail every single one.',
    readTime: '12 min',
    date: 'March 8, 2026',
    featured: false,
    color: '#F59E0B',
  },
  {
    slug: 'nism-exam-day-tips-checklist',
    category: 'Exam Tips',
    title: 'NISM Exam Day Checklist: 15 Things to Do Before You Sit for the Test',
    excerpt: 'From preparation the night before to exam center etiquette — everything you need for exam day to maximize your chances of passing.',
    readTime: '4 min',
    date: 'March 5, 2026',
    featured: false,
    color: '#10B981',
  },
];

export default function BlogPage() {
  const featured = posts.find(p => p.featured);
  const rest = posts.filter(p => !p.featured);

  return (
    <div style={{ paddingTop: '5rem', minHeight: '100vh', paddingBottom: '4rem' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, rgba(30,41,59,0.8), rgba(15,23,42,0.9))', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '3rem 0 2.5rem' }}>
        <div className="container-custom">
          <div className="section-tag">📝 Blog & Resources</div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>
            NISM Exam <span className="gradient-text">Study Resources</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '540px', lineHeight: 1.7 }}>
            Free study guides, exam tips, and resources to help you clear every NISM and Insurance exam.
          </p>
        </div>
      </div>

      <div className="container-custom" style={{ paddingTop: '2.5rem' }}>
        {/* Featured post */}
        {featured && (
          <div style={{ marginBottom: '2.5rem' }}>
            <Link href={`/blog/${featured.slug}`}>
              <div style={{
                background: `linear-gradient(135deg, rgba(59,130,246,0.12), rgba(30,41,59,0.95))`,
                border: '1px solid rgba(59,130,246,0.2)',
                borderRadius: '1.5rem',
                padding: '2.5rem',
                cursor: 'pointer',
                transition: 'all 0.3s',
                position: 'relative',
                overflow: 'hidden',
              }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)')}
              >
                <div style={{ position: 'absolute', top: 0, right: 0, width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)', borderRadius: '50%', transform: 'translate(30%, -30%)' }} />
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', alignItems: 'center' }}>
                  <span style={{ background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.4)', color: '#60A5FA', fontSize: '0.7rem', fontWeight: 700, padding: '0.2rem 0.65rem', borderRadius: '999px', letterSpacing: '0.05em' }}>
                    ⭐ FEATURED
                  </span>
                  <span style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem', fontWeight: 700, padding: '0.2rem 0.65rem', borderRadius: '999px' }}>
                    {featured.category}
                  </span>
                </div>
                <h2 style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', fontWeight: 900, lineHeight: 1.3, marginBottom: '0.75rem', position: 'relative', zIndex: 1 }}>
                  {featured.title}
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.25rem', maxWidth: '700px' }}>
                  {featured.excerpt}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Clock size={13} /> {featured.readTime} read
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem' }}>{featured.date}</span>
                  <span style={{ color: '#60A5FA', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem', marginLeft: 'auto' }}>
                    Read now <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Topic filters */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {['All', 'Study Guide', 'Exam Tips', 'How-To', 'Platform Review'].map((cat) => (
            <button key={cat} style={{
              padding: '0.4rem 0.875rem',
              borderRadius: '0.5rem',
              fontSize: '0.8rem',
              fontWeight: 600,
              border: cat === 'All' ? '1px solid rgba(59,130,246,0.4)' : '1px solid rgba(255,255,255,0.08)',
              background: cat === 'All' ? 'rgba(59,130,246,0.12)' : 'rgba(255,255,255,0.04)',
              color: cat === 'All' ? '#60A5FA' : 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Post grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {rest.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <div className="card" style={{ padding: '1.5rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.875rem', alignItems: 'center' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: post.color, flexShrink: 0 }} />
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    {post.category}
                  </span>
                </div>
                <h2 style={{ fontWeight: 700, fontSize: '0.975rem', lineHeight: 1.5, marginBottom: '0.75rem', flex: 1 }}>
                  {post.title}
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                  {post.excerpt}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Clock size={12} /> {post.readTime}
                  </span>
                  <span>{post.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          marginTop: '3rem',
          padding: '2.5rem',
          background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(30,41,59,0.8))',
          border: '1px solid rgba(59,130,246,0.15)',
          borderRadius: '1.5rem',
          textAlign: 'center',
        }}>
          <BookOpen size={36} style={{ color: '#60A5FA', margin: '0 auto 1rem' }} />
          <h3 style={{ fontWeight: 800, fontSize: '1.25rem', marginBottom: '0.5rem' }}>Ready to start your preparation?</h3>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '1.5rem' }}>Take a free demo test today — no login required.</p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/demo/series-va-mutual-fund-distributors">
              <button className="btn-outline">Try Free Demo</button>
            </Link>
            <Link href="/courses">
              <button className="btn-gold" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                Browse Courses <ArrowRight size={15} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
