'use client';
import { useState, useEffect } from 'react';
import { Play, AlertCircle, Loader2 } from 'lucide-react';

interface Props {
  videoUrl?: string; // e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ
  videoId?: string;  // e.g. dQw4w9WgXcQ
  title: string;
}

export default function VideoPlayer({ videoUrl, videoId: propVideoId, title }: Props) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [embedUrl, setEmbedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (propVideoId) {
      setEmbedUrl(`https://www.youtube.com/embed/${propVideoId}?autoplay=0&rel=0`);
      setIsLoaded(true);
    } else if (videoUrl) {
      // Extract video ID from YouTube URL
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = videoUrl.match(regExp);
      const videoId = (match && match[2].length === 11) ? match[2] : null;
      
      if (videoId) {
        setEmbedUrl(`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`);
        setIsLoaded(true);
      } else {
        setEmbedUrl(null);
      }
    } else if (title) {
      // Automate YouTube search for the title
      setIsLoaded(false);
      // Construct a better query using title and potentially a parent category if we had it
      // For now, using a generic "NISM lecture" suffix works well for our context
      const searchQuery = `${title} NISM Certification lecture`;
      fetch(`/api/youtube/search?q=${encodeURIComponent(searchQuery)}`)
        .then(res => res.json())
        .then(data => {
          if (data.videoId) {
            setEmbedUrl(`https://www.youtube.com/embed/${data.videoId}?autoplay=0&rel=0`);
          } else {
            setEmbedUrl(null);
          }
          setIsLoaded(true);
        })
        .catch(() => {
          setEmbedUrl(null);
          setIsLoaded(true);
        });
    }
  }, [videoUrl, title]);

  if (!videoUrl && !propVideoId && !title) {
    return (
      <div style={{ 
        width: '100%', 
        aspectRatio: '16/9', 
        background: '#1D1D1F', 
        borderRadius: '12px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '1rem',
        padding: '2rem'
      }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Play size={24} color="#86868B" />
        </div>
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ color: 'white', fontSize: '16px', marginBottom: '8px' }}>Video Lecture Not Available</h3>
          <p style={{ color: '#86868B', fontSize: '14px', maxWidth: '300px' }}>
            We are currently recording the lecture for "{title}". Check back soon!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', borderRadius: '12px', overflow: 'hidden', background: '#000', position: 'relative' }}>
      {!isLoaded && (
         <div style={{ 
           position: 'absolute', 
           inset: 0, 
           display: 'flex', 
           alignItems: 'center', 
           justifyContent: 'center',
           background: '#1D1D1F',
           zIndex: 2
         }}>
           <div style={{ textAlign: 'center' }}>
              <Loader2 className="animate-spin" size={32} color="#0071E3" style={{ margin: '0 auto 1rem' }} />
              <div style={{ color: 'white', fontSize: '14px' }}>Loading Chapter Lecture...</div>
           </div>
         </div>
      )}
      
      {embedUrl ? (
        <iframe
          width="100%"
          style={{ aspectRatio: '16/9', border: 'none' }}
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={() => setIsLoaded(true)}
        ></iframe>
      ) : (
        <div style={{ 
          width: '100%', 
          aspectRatio: '16/9', 
          background: '#1D1D1F', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <AlertCircle size={32} color="#FF3B30" />
          <div style={{ color: 'white', fontSize: '14px' }}>Invalid Video Source URL</div>
        </div>
      )}
    </div>
  );
}
