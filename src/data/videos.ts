export interface Video {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnailUrl: string;
  videoUrl: string;
  duration?: string;
  date?: string;
}

export const CATEGORIES = [
  'Tümü', 
  'Saha Haberi', 
  'Canlı Yayın', 
  'Özel Dosya', 
  'Röportaj'
];

export const VIDEOS: Video[] = [
  {
    id: '1',
    title: 'Kentte Dönüşüm Projeleri ve Yerel Etkileri',
    description: 'Şehir merkezindeki kentsel dönüşüm çalışmalarının mahalle sakinlerine etkisini yerinde incelediğimiz özel saha haberi.',
    category: 'Saha Haberi',
    thumbnailUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
    duration: '02:45',
    date: '2026'
  },
  {
    id: '2',
    title: 'Kültür ve Sanat Festivali Canlı Aktarımı',
    description: 'Uluslararası kültür festivalinin açılış gününden gerçekleşen canlı bağlantı ve etkinlik alanından sıcak gelişmeler.',
    category: 'Canlı Yayın',
    thumbnailUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: '01:50',
    date: '2026'
  },
  {
    id: '3',
    title: 'Sürdürülebilir Tarım ve Yerel Üretici Röportajı',
    description: 'Bölge çiftçileri ve ziraat mühendisleriyle gerçekleştirdiğimiz iklim değişikliği ve yerel üretim üzerine özel röportaj.',
    category: 'Röportaj',
    thumbnailUrl: 'https://images.unsplash.com/photo-1595009503377-e3be116106b6?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    duration: '03:15',
    date: '2026'
  },
  {
    id: '4',
    title: 'Özel Araştırma: Dijital Çağda Medya Okuryazarlığı',
    description: 'Yanlış bilgi yayılımı ve dezenformasyonla mücadelede yeni nesil medya araçlarının rolünü ele alan araştırma dosyası.',
    category: 'Özel Dosya',
    thumbnailUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: '04:10',
    date: '2026'
  }
];