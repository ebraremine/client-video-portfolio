import React, { useState, useEffect } from 'react';
import { CATEGORIES } from './data/videos';
import type { Video } from './data/videos';
import { VideoCard } from './components/VideoCard';
import { VideoModal } from './components/VideoModal';
import { CategoryFilter } from './components/CategoryFilter';
import { AdminModal } from './components/AdminModal';
import { AddVideoModal } from './components/AddVideoModal';
import { supabase } from './lib/supabase';
import { Radio, Newspaper, Lock, LogOut, Plus, Trash2 } from 'lucide-react';

export default function App() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Supabase'den Videoları Çekme
  const fetchVideos = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      const formattedVideos: Video[] = data.map((item) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        category: item.category,
        thumbnailUrl: item.thumbnail_url,
        videoUrl: item.video_url,
        duration: item.duration,
        date: item.date,
      }));
      setVideos(formattedVideos);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchVideos();

    // Oturum Kontrolü
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Video Silme (Yalnızca Yönetici)
  const handleDeleteVideo = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm('Bu haberi ve videoyu silmek istediğinize emin misiniz?')) return;

    const { error } = await supabase.from('videos').delete().eq('id', id);
    if (!error) {
      fetchVideos();
    } else {
      alert('Silme işlemi sırasında hata oluştu.');
    }
  };

  const filteredVideos = selectedCategory === 'Tümü'
    ? videos
    : videos.filter((v) => v.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8 sm:px-8 max-w-7xl mx-auto flex flex-col justify-between">
      <div>
        {/* Header */}
        <header className="mb-10 border-b border-slate-800/80 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-dustyPink-400 text-xs font-medium mb-3">
              <Radio className="w-3.5 h-3.5 animate-pulse text-red-400" />
              <span>Basın & TV Muhabiri Portfolyosu</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Haber Videoları ve Saha Çalışmaları
            </h1>
            <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl leading-relaxed">
              Saha haberleri, özel röportajlar ve canlı yayın aktarımlarının sergilendiği dinamik arşiv.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-2xl text-xs text-slate-300">
              <Newspaper className="w-4 h-4 text-dustyPink-400" />
              <span>Toplam <strong>{videos.length} Haber</strong></span>
            </div>

            {session ? (
              <>
                <button
                  onClick={() => setIsAddOpen(true)}
                  className="flex items-center gap-2 bg-dustyPink-500 hover:bg-dustyPink-600 text-slate-950 font-semibold px-4 py-2.5 rounded-2xl text-xs transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Yeni Haber Ekle</span>
                </button>
                <button
                  onClick={() => supabase.auth.signOut()}
                  className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white rounded-2xl text-xs transition-colors"
                  title="Çıkış Yap"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsAdminOpen(true)}
                className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-4 py-2.5 rounded-2xl text-xs transition-colors"
              >
                <Lock className="w-3.5 h-3.5 text-dustyPink-400" />
                <span>Yönetici Girişi</span>
              </button>
            )}
          </div>
        </header>

        {/* Kategori Filtresi */}
        <div className="mb-8">
          <CategoryFilter
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Video Grid */}
        <main>
          {loading ? (
            <div className="text-center py-20 text-slate-500 text-sm">Haber videoları yükleniyor...</div>
          ) : filteredVideos.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl">
              <p className="text-slate-400 font-medium">Henüz bu kategoride haber bulunmuyor.</p>
              {session && (
                <button
                  onClick={() => setIsAddOpen(true)}
                  className="mt-4 inline-flex items-center gap-2 bg-dustyPink-500 text-slate-950 text-xs font-semibold px-4 py-2 rounded-xl"
                >
                  <Plus className="w-4 h-4" /> İlk Haberi Ekle
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video) => (
                <div key={video.id} className="relative group">
                  <VideoCard video={video} onSelect={(v) => setActiveVideo(v)} />
                  {session && (
                    <button
                      onClick={(e) => handleDeleteVideo(video.id, e)}
                      className="absolute top-3 left-3 z-10 p-2 bg-red-500/80 hover:bg-red-600 text-white rounded-xl backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Haberi Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>

        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
        <AdminModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} onLoginSuccess={fetchVideos} />
        <AddVideoModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onVideoAdded={fetchVideos} />
      </div>

      <footer className="mt-20 pt-6 border-t border-slate-900 text-center text-xs text-slate-600">
        © 2026 Basın & Medya Muhabiri Portfolyo Sistemleri
      </footer>
    </div>
  );
}