import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { MoonPhase } from './MoonPhase';
import { articles, celestialObjects } from '../data/astronomyData';
import { MapPin, Star, Newspaper, ArrowRight, Sparkles } from 'lucide-react';
import { LocationData } from '../hooks/useLocation';
import { getMoonPhase, getPhaseName } from '../utils/astronomy';

interface HomeProps {
  locationName: string;
  currentBortle: number;
  setActiveTab: (tab: 'home' | 'articles' | 'learning' | 'observation' | 'moon') => void;
  onFocusObject: (obj: any) => void;
}

export const Home: React.FC<HomeProps> = ({ locationName, currentBortle, setActiveTab, onFocusObject }) => {
  const latestArticles = articles.slice(0, 3);
  
  // Use date-based seed to keep recommendation consistent for the whole day
  const today = new Date();
  const dateSeed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const recommendedIndex = dateSeed % celestialObjects.length;
  const recommendedObject = celestialObjects[recommendedIndex];

  const currentPhaseName = getPhaseName(getMoonPhase(new Date()));

  const handleFocusRecommended = () => {
    onFocusObject(recommendedObject);
    setActiveTab('observation');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto py-8">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Jelajahi Alam Semesta</h2>
        <p className="text-white/70 text-lg">
          Temukan keindahan langit malam, pelajari rasi bintang, dan ikuti berita astronomi terbaru.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* At a Glance */}
        <GlassCard className="p-6 md:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="text-blue-400" size={20} />
              <h3 className="text-xl font-bold">Sekilas Info Lokasi</h3>
            </div>
            <p className="text-white/80 mb-2">
              <span className="font-medium text-white">Lokasi Anda:</span> {locationName}
            </p>
            <p className="text-white/80 mb-4">
              <span className="font-medium text-white">Skala Bortle:</span> {currentBortle} 
              <span className="text-sm text-white/50 ml-2">
                ({currentBortle <= 4 ? 'Kondisi sangat baik untuk pengamatan' : currentBortle <= 6 ? 'Kondisi cukup untuk pengamatan dasar' : 'Polusi cahaya tinggi'})
              </span>
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MoonPhase date={new Date()} size={40} />
              <div>
                <div className="text-sm font-medium">Fase Bulan Saat Ini</div>
                <div className="text-xs text-white/50">{currentPhaseName}</div>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('moon')}
              className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              Kalender Bulan <ArrowRight size={16} />
            </button>
          </div>
        </GlassCard>

        {/* Recommended Feature */}
        <GlassCard className="p-6 flex flex-col justify-between bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-purple-400" size={20} />
              <h3 className="text-xl font-bold">Rekomendasi Malam Ini</h3>
            </div>
            <div className="mb-4">
              <h4 className="text-lg font-display font-bold text-purple-300">{recommendedObject.name}</h4>
              <p className="text-sm text-white/70 mt-1 line-clamp-3">{recommendedObject.description}</p>
            </div>
          </div>
          <button 
            onClick={handleFocusRecommended}
            className="w-full py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg text-sm font-medium transition-colors"
          >
            Lihat di Peta Langit
          </button>
        </GlassCard>
      </div>

      {/* Latest Articles Preview */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Newspaper className="text-blue-400" size={24} />
            <h3 className="text-2xl font-bold">Artikel Terbaru</h3>
          </div>
          <button 
            onClick={() => setActiveTab('articles')}
            className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            Lihat Semua <ArrowRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestArticles.map((article) => (
            <GlassCard key={article.id} className="overflow-hidden flex flex-col cursor-pointer hover:bg-white/10 transition-colors" onClick={() => setActiveTab('articles')}>
              <div className="h-40 w-full overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300">
                    {article.category}
                  </span>
                  <span className="text-xs text-white/40">{article.date}</span>
                </div>
                <h4 className="text-lg font-bold mb-2 line-clamp-2">{article.title}</h4>
                <p className="text-white/60 text-sm line-clamp-2 mt-auto">{article.excerpt}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
