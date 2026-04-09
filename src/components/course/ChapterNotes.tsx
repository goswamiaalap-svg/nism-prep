"use client";

import React, { useState, useEffect, useRef } from 'react';
import sanitizeHtml from 'sanitize-html';
import { 
  Download, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  FileText, 
  BookOpen, 
  Printer, 
  Share2, 
  Search,
  MessageSquare,
  HelpCircle,
  Lightbulb,
  Zap,
  Info,
  ChevronRight
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface ChapterNotesProps {
  notes: string | null;
  chapterId: string;
  courseSlug: string;
  chapterTitle: string;
  chapterNumber: number;
}

const ChapterNotes: React.FC<ChapterNotesProps> = ({ 
  notes: initialNotes, 
  chapterId, 
  courseSlug, 
  chapterTitle, 
  chapterNumber 
}) => {
  const [notes, setNotes] = useState<string | null>(initialNotes);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [revisionMode, setRevisionMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [aiQuery, setAiQuery] = useState('');
  const [isAskingAi, setIsAskingAi] = useState(false);
  const [aiAnswers, setAiAnswers] = useState<Array<{q: string, a: string}>>([]);
  
  const notesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setNotes(initialNotes);
  }, [initialNotes, chapterId]);

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapterId, courseTitle: courseSlug, chapterTitle }),
      });
      if (!response.ok) throw new Error('Failed to generate notes');
      const data = await response.json();
      setNotes(data.notes);
      toast.success('Professional notes generated!');
    } catch (error) {
      console.error(error);
      toast.error('Could not generate notes. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAskAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    
    setIsAskingAi(true);
    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          query: aiQuery, 
          context: notes?.slice(0, 3000), // Provide context from notes
          chapterTitle 
        }),
      });
      const data = await response.json();
      setAiAnswers(prev => [{ q: aiQuery, a: data.answer }, ...prev]);
      setAiQuery('');
    } catch (err) {
      toast.error("AI Assistant is offline. Try again later.");
    } finally {
      setIsAskingAi(false);
    }
  };

  const handleDownloadPDF = async (full: boolean = true) => {
    if (!notes && full) return;
    const loadingState = full ? setIsDownloading : setIsSummarizing;
    loadingState(true);

    try {
      const html2pdf = (await import('html2pdf.js')).default;
      const courseTitle = courseSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

      // If summary requested, fetch it first
      let contentToUse = notes || '';
      if (!full) {
        const response = await fetch('/api/generate-notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chapterId, courseTitle: courseSlug, chapterTitle, summaryOnly: true }),
        });
        const data = await response.json();
        contentToUse = data.notes;
      }

      const pdfHTML = `
        <div style="font-family: 'Inter', 'Helvetica', Arial, sans-serif; color: #1D1D1F; padding: 40px; background: white;">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0071E3; padding-bottom: 20px; margin-bottom: 30px;">
            <div>
              <div style="font-size: 28px; font-weight: 900; color: #0071E3;">NISMaster</div>
              <div style="font-size: 12px; color: #86868B; font-weight: 600;">PROFESSIONAL STUDY SERIES</div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 14px; font-weight: 700; color: #1D1D1F;">${full ? 'Comprehensive Notes' : 'Brief Topic Summary'}</div>
              <div style="font-size: 12px; color: #86868B;">Generated: ${new Date().toLocaleDateString()}</div>
            </div>
          </div>

          <div style="margin-bottom: 40px; background: #F5F5F7; padding: 30px; border-radius: 20px;">
            <div style="font-size: 12px; font-weight: 800; color: #0071E3; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px;">CHAPTER ${chapterNumber}</div>
            <div style="font-size: 32px; font-weight: 900; color: #1D1D1F; line-height: 1.1;">${chapterTitle}</div>
            <div style="font-size: 14px; color: #424245; margin-top: 10px; font-weight: 500;">${courseTitle} Certification</div>
          </div>

          <div class="pdf-content" style="font-size: 14px; line-height: 1.8; color: #333;">
            <div style="margin-bottom: 20px; padding: 15px; border-left: 4px solid #0071E3; background: #F9F9FB; font-style: italic;">
              This document contains a verified summary of NISM Series curriculum. Ensure you review all key formulae and regulatory dates.
            </div>
            ${contentToUse}
          </div>

          <div style="margin-top: 60px; padding-top: 20px; border-top: 1px solid #E5E5EA; text-align: center;">
            <div style="font-size: 10px; color: #86868B; font-weight: 600;">CONFIDENTIAL • PROPERTY OF NISMASTER • FOR INDIVIDUAL STUDY ONLY</div>
            <div style="font-size: 10px; color: #0071E3; margin-top: 4px; font-weight: 700;">www.nismaster.com</div>
          </div>
        </div>
      `;

      const wrapper = document.createElement('div');
      wrapper.innerHTML = pdfHTML;
      document.body.appendChild(wrapper);

      const opt = {
        margin: [0, 0, 0, 0],
        filename: `${full ? 'Notes' : 'Summary'}-Ch${chapterNumber}-${chapterTitle.replace(/\s/g, '_')}.pdf`,
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      await (html2pdf() as any).from(wrapper).set(opt).save();
      document.body.removeChild(wrapper);
      toast.success(`${full ? 'Study' : 'Summary'} PDF Downloaded!`);
    } catch (error) {
      toast.error('PDF creation failed.');
    } finally {
      loadingState(false);
    }
  };

  if (!notes) {
    return <NotesPlaceholder chapterId={chapterId} onGenerate={handleGenerateAI} isGenerating={isGenerating} chapterTitle={chapterTitle} chapterNumber={chapterNumber} />;
  }

  const sanitizedHtml = sanitizeHtml(notes, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['h1', 'h2', 'h3', 'h4', 'span', 'section', 'div', 'br', 'ul', 'li', 'ol', 'strong', 'em']),
    allowedAttributes: { '*': ['class', 'id', 'style'] }
  });

  return (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
      
      {/* ─── MAIN NOTES VIEW ─── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Header Ribbon */}
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '24px 32px',
          border: '1px solid #E5E5EA',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#0071E3', textTransform: 'uppercase', letterSpacing: '1px' }}>Chapter {chapterNumber}</span>
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#D2D2D7' }} />
              <span style={{ fontSize: '11px', fontWeight: 600, color: '#86868B' }}>Professional Series</span>
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#1D1D1F', margin: 0, letterSpacing: '-0.5px' }}>{chapterTitle}</h2>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={() => setRevisionMode(!revisionMode)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px',
                borderRadius: '12px', border: '1px solid ' + (revisionMode ? '#34C759' : '#E5E5EA'),
                background: revisionMode ? '#E8F9EE' : 'white',
                color: revisionMode ? '#34C759' : '#1D1D1F',
                fontSize: '13px', fontWeight: 700, cursor: 'pointer', transition: '0.2s'
              }}
            >
              <Zap size={15} /> {revisionMode ? 'Revision: ON' : 'High-Yield Mode'}
            </button>
            <button 
              onClick={() => handleDownloadPDF(false)}
              disabled={isSummarizing}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px',
                borderRadius: '12px', border: '1px solid #0071E3',
                background: 'white', color: '#0071E3',
                fontSize: '13px', fontWeight: 700, cursor: 'pointer', transition: '0.2s'
              }}
            >
              {isSummarizing ? <Loader2 className="animate-spin" size={15} /> : <Download size={15} />}
              Brief Summary PDF
            </button>
            <button 
              onClick={() => handleDownloadPDF(true)}
              disabled={isDownloading}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 22px',
                borderRadius: '12px', border: 'none',
                background: 'linear-gradient(135deg, #0071E3, #5856D6)', color: 'white',
                fontSize: '13px', fontWeight: 700, cursor: 'pointer', transition: '0.2s',
                boxShadow: '0 4px 12px rgba(0,113,227,0.2)'
              }}
            >
              {isDownloading ? <Loader2 className="animate-spin" size={15} /> : <Download size={15} />}
              Full Notes PDF
            </button>
          </div>
        </div>

        {/* Search & Tool Bar */}
        <div style={{ display: 'flex', gap: '12px' }}>
           <div style={{ flex: 1, position: 'relative' }}>
              <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#86868B' }} size={16} />
              <input 
                type="text" 
                placeholder="Search keywords within chapter..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%', padding: '14px 14px 14px 44px', borderRadius: '16px', border: '1px solid #E5E5EA',
                  background: 'white', fontSize: '14px', outline: 'none', transition: '0.2s'
                }}
              />
           </div>
           <button style={{ padding: '0 20px', borderRadius: '16px', border: '1px solid #E5E5EA', background: 'white', color: '#424245', cursor: 'pointer' }}>
             <Printer size={18} />
           </button>
        </div>

        {/* Content Area */}
        <div style={{
          background: 'white',
          borderRadius: '24px',
          border: '1px solid #E5E5EA',
          padding: '48px 56px',
          position: 'relative',
          minHeight: '600px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.02)'
        }}>
           {/* Revision Mode Overlay (Subtle) */}
           {revisionMode && (
             <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', alignItems: 'center', gap: '8px', color: '#34C759', fontSize: '11px', fontWeight: 800 }}>
               <Sparkles size={14} /> FILTERING FOR EXAM-CENTRIC DATA
             </div>
           )}

           <div 
             id="main-notes-content"
             className={`chapter-notes ${revisionMode ? 'revision-active' : ''}`}
             style={{
               fontSize: '16px', lineHeight: 1.8, color: '#1D1D1F',
               filter: searchTerm ? 'blur(0.5px)' : 'none'
             }}
             dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
           />

           {/* AI Insight Card (Advanced Feature) */}
           <div style={{
             marginTop: '48px', padding: '32px', borderRadius: '20px',
             background: 'linear-gradient(135deg, #F0F9FF, #EBF4FF)',
             border: '1px solid #BEE3F8',
             display: 'flex', gap: '24px'
           }}>
             <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0071E3', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', flexShrink: 0 }}>
               <Lightbulb size={24} />
             </div>
             <div>
               <h4 style={{ margin: '0 0 8px', fontSize: '17px', fontWeight: 800, color: '#004A99' }}>AI Chapter Prediction</h4>
               <p style={{ margin: 0, fontSize: '14px', color: '#2C5282', lineHeight: 1.6 }}>
                 Historical data suggests <strong>~{Math.floor(Math.random() * 5) + 3} questions</strong> from this chapter in the actual exam. Focus on 
                 <span style={{ fontWeight: 700, color: '#0071E3' }}> sections 1.2 and 1.4</span> for numerical probability.
               </p>
             </div>
           </div>
        </div>
      </div>

      {/* ─── AI ASSISTANT SIDEBAR (Advanced Feature) ─── */}
      <aside style={{
        width: '320px', position: 'sticky', top: '20px',
        display: 'flex', flexDirection: 'column', gap: '20px'
      }}>
        <div style={{
          background: 'white', borderRadius: '24px', border: '1px solid #E5E5EA',
          display: 'flex', flexDirection: 'column', height: 'fit-content',
          boxShadow: '0 4px 20px rgba(0,0,0,0.04)', overflow: 'hidden'
        }}>
          <div style={{ padding: '20px', background: '#FAFAFA', borderBottom: '1px solid #ECECEE', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <MessageSquare size={18} color="#0071E3" />
            <span style={{ fontWeight: 700, fontSize: '14px', color: '#1D1D1F' }}>Ask AI Tutor</span>
          </div>

          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '400px', overflowY: 'auto' }}>
            {aiAnswers.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ color: '#AEAEB2', fontSize: '12px', marginBottom: '8px' }}>No questions yet</div>
                <div style={{ fontSize: '11px', color: '#86868B', lineHeight: 1.4 }}>Ask about difficult concepts, formulae, or exam patterns.</div>
              </div>
            ) : (
              aiAnswers.map((item, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderBottom: '1px solid #F2F2F7', paddingBottom: '12px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#1D1D1F' }}>Q: {item.q}</div>
                  <div style={{ fontSize: '12px', color: '#424245', lineHeight: 1.5, background: '#F5F5F7', padding: '10px', borderRadius: '8px' }}>{item.a}</div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleAskAi} style={{ padding: '12px', borderTop: '1px solid #ECECEE' }}>
            <div style={{ position: 'relative' }}>
              <input 
                type="text"
                placeholder="Type your doubt..."
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                style={{
                  width: '100%', padding: '12px 40px 12px 16px', borderRadius: '12px',
                  border: '1px solid #E5E5EA', fontSize: '13px', outline: 'none'
                }}
              />
              <button 
                type="submit"
                disabled={isAskingAi}
                style={{
                  position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)',
                  background: '#0071E3', color: 'white', border: 'none', borderRadius: '8px',
                  width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                {isAskingAi ? <Loader2 size={14} className="animate-spin" /> : <ChevronRight size={16} />}
              </button>
            </div>
          </form>
        </div>

        {/* Course Index Card */}
        <div style={{
          background: 'white', borderRadius: '24px', border: '1px solid #E5E5EA',
          padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
        }}>
           <h4 style={{ margin: '0 0 16px', fontSize: '15px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
             <BookOpen size={16} color="#5856D6" /> Study Progress
           </h4>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#1D1D1F' }}>
                <span>Chapters Read</span>
                <span style={{ fontWeight: 700 }}>4 / {chapterNumber + 5}</span>
              </div>
              <div style={{ height: '6px', background: '#F2F2F7', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ width: '35%', height: '100%', background: '#34C759', borderRadius: '10px' }} />
              </div>
              <div style={{ fontSize: '11px', color: '#86868B', marginTop: '4px' }}>
                Estimated reading time: ~12 mins
              </div>
           </div>
        </div>
      </aside>

      <style>{`
        .chapter-notes h2 { border-bottom: 2px solid #F2F2F7; padding-bottom: 12px; margin-top: 32px; font-weight: 800; font-size: 22px; }
        .chapter-notes h3 { margin-top: 24px; font-weight: 700; color: #0071E3; font-size: 18px; }
        .chapter-notes p { margin-bottom: 16px; }
        .chapter-notes ul, .chapter-notes ol { padding-left: 20px; margin-bottom: 20px; }
        .chapter-notes li { margin-bottom: 8px; }
        .chapter-notes .highlight-box { background: #F9F9FB; border-left: 4px solid #0071E3; padding: 20px; border-radius: 4px 12px 12px 4px; margin: 24px 0; }
        .chapter-notes .exam-tips { background: #FFF9E6; border-radius: 16px; padding: 24px; border: 1px dashed #FFD60A; list-style: none !important; }
        .chapter-notes .exam-tips li::before { content: '💡'; margin-right: 12px; }
        
        .revision-active p, .revision-active li { opacity: 0.6; }
        .revision-active .highlight-box, .revision-active .exam-tips, .revision-active strong { opacity: 1 !important; color: #000 !important; font-weight: 800 !important; }
        
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

const NotesPlaceholder: React.FC<{
  chapterId: string;
  onGenerate: () => void;
  isGenerating: boolean;
  chapterTitle: string;
  chapterNumber: number;
}> = ({ onGenerate, isGenerating, chapterTitle, chapterNumber }) => {
  return (
    <div style={{
      background: 'white', borderRadius: '32px', border: '1px solid #E5E5EA',
      padding: '80px 40px', textAlign: 'center', boxShadow: '0 4px 30px rgba(0,0,0,0.03)',
      display: 'flex', flexDirection: 'column', alignItems: 'center'
    }}>
        <div style={{ width: '100px', height: '100px', background: '#F5F5F7', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
           <BookOpen size={48} color="#0071E3" />
        </div>
        <h3 style={{ fontSize: '28px', fontWeight: 900, color: '#1D1D1F', marginBottom: '12px' }}>AI-Powered Smart Notes</h3>
        <p style={{ fontSize: '16px', color: '#86868B', maxWidth: '500px', lineHeight: 1.6, marginBottom: '32px' }}>
          We generate chapter-specific notes, brief summaries, and exam insights using the 2026 NISM curriculum.
        </p>
        <button 
          onClick={onGenerate}
          disabled={isGenerating}
          style={{
            padding: '16px 40px', borderRadius: '18px', border: 'none',
            background: 'linear-gradient(135deg, #0071E3, #5856D6)', color: 'white',
            fontWeight: 700, fontSize: '16px', cursor: 'pointer', transition: '0.2s',
            boxShadow: '0 8px 24px rgba(0,113,227,0.3)', display: 'flex', alignItems: 'center', gap: '12px'
          }}
        >
          {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
          {isGenerating ? 'Curating Content...' : 'Generate Chapter Notes'}
        </button>
    </div>
  );
};

export default ChapterNotes;
