"use client";

import React, { useState } from 'react';

interface VideoPlayerProps {
  youtubeId: string | null;
  title: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ youtubeId, title }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  if (!youtubeId) {
    return (
      <div className="relative w-full aspect-video bg-gray-900 rounded-xl flex items-center justify-center text-white text-center p-6 border border-gray-800">
        <div className="max-w-md">
          <div className="text-4xl mb-4">📺</div>
          <p className="text-lg font-medium">Video is being prepared for this chapter.</p>
          <p className="text-gray-400 mt-2">Try the study notes below or check back later.</p>
        </div>
      </div>
    );
  }

  const embedUrl = `https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`;

  return (
    <div className="relative w-full bg-black rounded-xl overflow-hidden shadow-2xl">
      {isLoading && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 animate-pulse z-10">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-blue-400 font-medium">Loading lecture...</p>
          </div>
        </div>
      )}

      {hasError ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white z-20 p-6 text-center">
          <div className="max-w-md">
            <div className="text-3xl mb-4">⚠️</div>
            <p className="text-lg font-bold text-red-500">Video temporarily unavailable</p>
            <p className="text-gray-400 mt-2">
              YouTube seems to be blocked or unavailable. Please try refreshing or use study notes below.
            </p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      ) : (
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full aspect-video rounded-xl"
          onLoad={() => setIsLoading(false)}
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
};

export default VideoPlayer;
