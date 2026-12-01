import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Video } from '../data/videos';

interface VideoModalProps {
  video: Video | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!video) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-slate-950/90 backdrop-blur-md"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Kapat Butonu */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-white/10 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Oynatıcı */}
        <div className="relative aspect-video bg-black w-full">
          <video
            key={video.videoUrl}
            src={video.videoUrl}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="w-full h-full object-contain"
          >
            Tarayıcınız video oynatmayı desteklemiyor.
          </video>
        </div>

        {/* Bilgi Alanı */}
        <div className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-dustyPink-500/10 text-dustyPink-400 border border-dustyPink-500/20">
              {video.category}
            </span>
            {video.date && <span className="text-xs text-slate-400">{video.date}</span>}
          </div>
          <h2 className="text-2xl font-bold text-slate-100">{video.title}</h2>
          <p className="text-slate-300 mt-2 text-sm leading-relaxed">{video.description}</p>
        </div>
      </div>
    </div>
  );
};