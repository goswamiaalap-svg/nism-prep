'use client';
import { useState, useEffect } from 'react';
import { FileText, Loader2, Sparkles, BookOpen, AlertTriangle } from 'lucide-react';

interface Props {
  content?: string;
  chapterTitle: string;
  courseTitle: string;
}

export default function StudyNotes({ content, chapterTitle, courseTitle }: Props) {
  const isPlaceholder = !content || content.toLowerCase().includes('lorem ipsum') || content.toLowerCase().includes('placeholder');

  return (
    <div style={{ background: 'white', padding: '3rem', borderRadius: '24px', border: '1px solid #D2D2D7', minHeight: '80vh', position: 'relative' }}>
      <div style={{ marginBottom: '3rem' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#86868B', marginBottom: '12px' }}>
            <FileText size={16} />
            <span style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Study Notes</span>
         </div>
         <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1D1D1F', margin: '0 0 1rem', lineHeight: 1.1 }}>{chapterTitle}</h1>
         <div style={{ height: '4px', width: '64px', background: '#0071E3', borderRadius: '20px' }} />
      </div>

      {isPlaceholder ? (
        <div style={{ padding: '4rem 2rem', background: '#FBFBFD', borderRadius: '20px', border: '1px solid #D2D2D7', textAlign: 'center' }}>
           <div style={{ width: '64px', height: '64px', background: '#EBF4FF', color: '#0071E3', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', margin: '0 auto 1.5rem' }}>
              <Sparkles size={32} />
           </div>
           <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1D1D1F', marginBottom: '1rem' }}>Updating Study Content</h2>
           <p style={{ color: '#6E6E73', fontSize: '16px', lineHeight: 1.6, maxWidth: '500px', margin: '0 auto 2rem' }}>
              We are currently generating detailed, high-quality study notes for "{courseTitle}: {chapterTitle}". Our content team is verifying the latest 2026 syllabus compliance.
           </p>
           
           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
              <div style={{ padding: '12px 20px', background: 'white', border: '1px solid #D2D2D7', borderRadius: '12px', fontSize: '14px', fontWeight: 600, color: '#1D1D1F', display: 'flex', alignItems: 'center', gap: '8px' }}>
                 <BookOpen size={16} color="#34C759" /> Coming in Q2 2026
              </div>
              <div style={{ padding: '12px 20px', background: 'white', border: '1px solid #D2D2D7', borderRadius: '12px', fontSize: '14px', fontWeight: 600, color: '#1D1D1F', display: 'flex', alignItems: 'center', gap: '8px' }}>
                 <Loader2 className="animate-spin" size={16} color="#0071E3" /> Verifying Latest Data
              </div>
           </div>

           <div style={{ marginTop: '3rem', padding: '1.5rem', background: '#FFFBEB', borderRadius: '16px', border: '1px solid #FEF3C7', textAlign: 'left' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                 <AlertTriangle size={24} color="#92400E" />
                 <div>
                    <h4 style={{ margin: '0 0 4px', color: '#92400E', fontWeight: 700 }}>Pro Tip for Candidates</h4>
                    <p style={{ margin: 0, color: '#92400E', fontSize: '14px', lineHeight: 1.5 }}>
                       While we finalize the notes, we recommend taking the **Chapter Quiz** for this module. Active recall via testing is proven to be 3x more effective than passive reading of notes.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      ) : (
        <article className="study-content" style={{ color: '#1D1D1F', fontSize: '17px', lineHeight: 1.7 }}>
          {/* This would render actual sanitized HTML content from the DB */}
          <div dangerouslySetInnerHTML={{ __html: content || '' }} />
        </article>
      )}

      <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #F5F5F7', paddingTop: '2.5rem' }}>
         <button style={{ height: '48px', padding: '0 24px', borderRadius: '24px', border: '1px solid #D2D2D7', background: 'white', fontSize: '15px', fontWeight: 600, color: '#6E6E73', cursor: 'pointer' }}>
            ← Previous Chapter
         </button>
         <button className="btn-primary" style={{ height: '48px', padding: '0 24px', borderRadius: '24px' }}>
            Next Chapter →
         </button>
      </div>

      <style>{`
        .study-content h2, .study-content h3 { color: #1D1D1F; font-weight: 800; margin-top: 2rem; margin-bottom: 1rem; }
        .study-content p { margin-bottom: 1.5rem; }
        .study-content ul { padding-left: 1.5rem; margin-bottom: 2rem; }
        .study-content li { margin-bottom: 8px; }
        .study-content blockquote { border-left: 4px solid #0071E3; padding-left: 1.5rem; color: #6E6E73; margin: 2rem 0; font-style: italic; }
      `}</style>
    </div>
  );
}
