import React from 'react';
import { Play, Clock } from 'lucide-react';
import type { Video } from '../data/videos';

interface VideoCardProps {
  video: Video;
  onSelect: (video: Video) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(video)}
      className="group relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-dustyPink-500/50 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-dustyPink-500/10"
    >
      {/* Kapak Resmi ve Play Overlay */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-dustyPink-500 group-hover:border-dustyPink-400 transition-all duration-300">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </div>
        </div>
        {video.duration && (
          <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-slate-950/80 backdrop-blur-md rounded-md text-xs text-slate-300 font-medium flex items-center gap-1 border border-white/10">
            <Clock className="w-3 h-3" />
            {video.duration}
          </span>
        )}
      </div>

      {/* Video Detayları */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-dustyPink-500/10 text-dustyPink-400 border border-dustyPink-500/20">
            {video.category}
          </span>
          {video.date && <span className="text-xs text-slate-500">{video.date}</span>}
        </div>
        <h3 className="font-semibold text-slate-100 text-lg group-hover:text-dustyPink-400 transition-colors line-clamp-1">
          {video.title}
        </h3>
        <p className="text-slate-400 text-sm mt-1 line-clamp-2">
          {video.description}
        </p>
      </div>
    </div>
  );
};