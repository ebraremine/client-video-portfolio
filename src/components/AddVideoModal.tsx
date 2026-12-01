import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { CATEGORIES } from '../data/videos';

interface AddVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVideoAdded: () => void;
}

export const AddVideoModal: React.FC<AddVideoModalProps> = ({ isOpen, onClose, onVideoAdded }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[1] || 'Saha Haberi');
  const [duration, setDuration] = useState('02:00');
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!thumbnailFile || !videoFile) {
      setError('Lütfen hem kapak görseli hem de video dosyası seçin.');
      return;
    }

    setUploading(true);
    setError('');

    try {
      // 1. Kapak Görselini Supabase Storage'a Yükleme
      const thumbExt = thumbnailFile.name.split('.').pop();
      const thumbFileName = `thumb_${Date.now()}.${thumbExt}`;
      const { error: thumbErr } = await supabase.storage
        .from('media')
        .upload(thumbFileName, thumbnailFile);
      if (thumbErr) throw thumbErr;

      // 2. Video Dosyasını Supabase Storage'a Yükleme
      const videoExt = videoFile.name.split('.').pop();
      const videoFileName = `video_${Date.now()}.${videoExt}`;
      const { error: videoErr } = await supabase.storage
        .from('media')
        .upload(videoFileName, videoFile);
      if (videoErr) throw videoErr;

      // Public URL'leri Alma
      const { data: thumbUrlData } = supabase.storage.from('media').getPublicUrl(thumbFileName);
      const { data: videoUrlData } = supabase.storage.from('media').getPublicUrl(videoFileName);

      // 3. Veritabanına (videos tablosu) Ekleme
      const { error: dbErr } = await supabase.from('videos').insert([
        {
          title,
          description,
          category,
          duration,
          date: '2026',
          thumbnail_url: thumbUrlData.publicUrl,
          video_url: videoUrlData.publicUrl,
        },
      ]);

      if (dbErr) throw dbErr;

      setUploading(false);
      onVideoAdded();
      onClose();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Yükleme sırasında bir hata oluştu.');
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl my-8">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-6 text-dustyPink-400">
          <Upload className="w-6 h-6" />
          <h2 className="text-xl font-bold text-white">Yeni Haber Videosu Ekle</h2>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Haber Başlığı</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Örn: Kentleşme ve Ulaşım Projeleri"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-dustyPink-500 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-dustyPink-500 text-sm"
              >
                {CATEGORIES.filter((c) => c !== 'Tümü').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Haber Süresi</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="Örn: 02:30"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-dustyPink-500 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Haber Özeti / Açıklaması</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Haber içeriğine dair kısa bilgi..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-dustyPink-500 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Kapak Fotoğrafı</label>
              <input
                type="file"
                accept="image/*"
                required
                onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Video Dosyası (MP4)</label>
              <input
                type="file"
                accept="video/*"
                required
                onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="w-full mt-4 bg-dustyPink-500 hover:bg-dustyPink-600 text-slate-950 font-semibold py-2.5 rounded-xl transition-colors text-sm disabled:opacity-50"
          >
            {uploading ? 'Videolar Yükleniyor (Bekleyiniz)...' : 'Haberi Yayınla'}
          </button>
        </form>
      </div>
    </div>
  );
};