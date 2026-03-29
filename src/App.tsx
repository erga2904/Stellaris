import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Newspaper, 
  BookOpen, 
  Moon, 
  Orbit, 
  Star, 
  ChevronRight, 
  Telescope,
  X,
  Menu,
  Download,
  Home as HomeIcon,
  MapPin,
  Search,
  Map as MapIcon,
  Loader2,
  Sparkles,
  FileText,
  Languages,
  Zap,
  ChevronDown
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';
import { articles, learningModules, Article, CelestialObject } from './data/astronomyData';
import { GlassCard } from './components/GlassCard';
import { MoonPhase } from './components/MoonPhase';
import { SkyMap } from './components/SkyMap';
import { Home } from './components/Home';
import { MoonCalendar } from './components/MoonCalendar';
import { useLocation } from './hooks/useLocation';
import { fetchWeather, WeatherData } from './services/weatherService';

interface NavItemProps {
  id: 'home' | 'articles' | 'learning' | 'observation' | 'moon';
  icon: any;
  label: string;
  activeTab: string;
  onClick: (id: any) => void;
}

const NavItem = ({ id, icon: Icon, label, activeTab, onClick }: NavItemProps) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => onClick(id)}
    className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-colors duration-300 ${
      activeTab === id 
        ? 'text-white' 
        : 'text-white/50 hover:text-white hover:bg-white/5'
    }`}
  >
    {activeTab === id && (
      <motion.div
        layoutId="activeTabIndicator"
        className="absolute inset-0 bg-white/15 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)] border border-white/10"
        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
      />
    )}
    <span className="relative z-10 flex items-center gap-2">
      <Icon size={18} />
      <span className="font-medium">{label}</span>
    </span>
  </motion.button>
);

const DropdownItem = ({ id, icon: Icon, label, activeTab, onClick }: NavItemProps) => (
  <motion.button
    whileHover={{ x: 4, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
    onClick={() => onClick(id)}
    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
      activeTab === id 
        ? 'text-blue-400 bg-blue-400/10' 
        : 'text-white/60 hover:text-white'
    }`}
  >
    <Icon size={16} />
    <span className="font-medium text-sm">{label}</span>
  </motion.button>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'articles' | 'learning' | 'observation' | 'moon'>(() => {
    return (localStorage.getItem('stellaris_activeTab') as any) || 'home';
  });

  React.useEffect(() => {
    localStorage.setItem('stellaris_activeTab', activeTab);
  }, [activeTab]);

  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [focusedObject, setFocusedObject] = useState<CelestialObject | null>(null);
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [activeModuleId, setActiveModuleId] = useState<string>(learningModules[0].id);
  const [fetchedArticles, setFetchedArticles] = useState<Article[]>([]);
  const [isLoadingArticles, setIsLoadingArticles] = useState(false);
  const [isFetchingFullContent, setIsFetchingFullContent] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [aiStatus, setAiStatus] = useState<string>('');
  
  const { location, locationName, terrainType, currentBortle, changeLocation } = useLocation();
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [searchLocationQuery, setSearchLocationQuery] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  // Fetch weather data when location changes
  React.useEffect(() => {
    const updateWeather = async () => {
      try {
        const data = await fetchWeather(location.lat, location.lng);
        setWeatherData(data);
      } catch (error) {
        console.error('Error updating weather:', error);
      }
    };
    updateWeather();
  }, [location]);

  React.useEffect(() => {
    if (activeTab === 'articles' && fetchedArticles.length === 0) {
      setIsLoadingArticles(true);
      fetch('https://api.spaceflightnewsapi.net/v4/articles?limit=12')
        .then(res => res.json())
        .then(data => {
          const mappedArticles: Article[] = data.results.map((item: any) => ({
            id: item.id.toString(),
            title: item.title,
            excerpt: item.summary,
            content: item.summary,
            date: new Date(item.published_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }),
            image: item.image_url,
            category: item.news_site,
            url: item.url
          }));
          setFetchedArticles(mappedArticles);
        })
        .catch(err => {
          console.error('Failed to fetch articles:', err);
          setFetchedArticles(articles);
        })
        .finally(() => {
          setIsLoadingArticles(false);
        });
    }
  }, [activeTab]);

  const displayArticles = fetchedArticles.length > 0 ? fetchedArticles : articles;
  const sortedArticles = [...displayArticles].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
  };

  const handleSummarize = async () => {
    if (!selectedArticle) return;
    
    // Check if already summarized
    if (selectedArticle.isSummarized) return;

    setIsSummarizing(true);
    setAiStatus('Merangkum artikel...');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Buatlah rangkuman singkat, padat, dan jelas dari artikel ini: ${selectedArticle.url || selectedArticle.title}. 
        Gunakan bahasa Indonesia yang santai namun informatif. 
        Gunakan poin-poin (bullet points) untuk memudahkan pembaca. 
        Teks artikel: ${selectedArticle.content}`,
        config: {
          tools: selectedArticle.url ? [{ urlContext: {} }] : []
        }
      });

      if (response.text) {
        const summarizedContent = response.text;
        setFetchedArticles(prev => prev.map(a => 
          a.id === selectedArticle.id ? { ...a, content: summarizedContent, isSummarized: true } : a
        ));
        setSelectedArticle({ ...selectedArticle, content: summarizedContent, isSummarized: true });
      }
    } catch (error) {
      console.error('Failed to summarize:', error);
    } finally {
      setIsSummarizing(false);
      setAiStatus('');
    }
  };

  const handleScrape = async () => {
    if (!selectedArticle || !selectedArticle.url) return;

    // Check if already scraped
    if (selectedArticle.isScraped) return;

    setIsFetchingFullContent(true);
    setAiStatus('Mengambil konten lengkap...');
    try {
      const response = await fetch(`/api/scrape?url=${encodeURIComponent(selectedArticle.url)}`);
      if (!response.ok) throw new Error('Failed to fetch from scraper');
      
      const data = await response.json();

      if (data.content) {
        const fullContent = data.content;
        setFetchedArticles(prev => prev.map(a => 
          a.id === selectedArticle.id ? { ...a, content: fullContent, isScraped: true } : a
        ));
        setSelectedArticle({ ...selectedArticle, content: fullContent, isScraped: true });
      }
    } catch (error) {
      console.error('Failed to scrape:', error);
    } finally {
      setIsFetchingFullContent(false);
      setAiStatus('');
    }
  };

  const handleTranslate = async () => {
    if (!selectedArticle) return;
    setIsTranslating(true);
    setAiStatus('Menerjemahkan ke Bahasa Indonesia...');
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: selectedArticle.content,
          to: 'id'
        }),
      });

      if (!response.ok) throw new Error('Failed to translate');
      
      const data = await response.json();

      if (data.text) {
        setSelectedArticle({ ...selectedArticle, content: data.text });
      }
    } catch (error) {
      console.error('Failed to translate:', error);
    } finally {
      setIsTranslating(false);
      setAiStatus('');
    }
  };

  const handleTabClick = (id: any) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-[100] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-full px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
              <Star className="text-white fill-white" size={20} />
            </div>
            <h1 className="text-2xl font-display font-bold tracking-tight">STELLARIS</h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            <NavItem id="home" icon={HomeIcon} label="Beranda" activeTab={activeTab} onClick={handleTabClick} />
            <NavItem id="observation" icon={MapIcon} label="Peta Langit" activeTab={activeTab} onClick={handleTabClick} />
            <NavItem id="moon" icon={Moon} label="Fase Bulan" activeTab={activeTab} onClick={handleTabClick} />
            
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-colors duration-300 ${
                  ['articles', 'learning'].includes(activeTab) 
                    ? 'text-white' 
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                {['articles', 'learning'].includes(activeTab) && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-white/15 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)] border border-white/10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span className="font-medium">Lainnya</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 ${isMoreMenuOpen ? 'rotate-180' : ''}`} />
                </span>
              </motion.button>

              <AnimatePresence>
                {isMoreMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-[110]" 
                      onClick={() => setIsMoreMenuOpen(false)} 
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-48 glass rounded-2xl p-2 z-[120] border border-white/10 shadow-2xl overflow-hidden"
                    >
                      <DropdownItem id="articles" icon={Newspaper} label="Artikel" activeTab={activeTab} onClick={(id) => { handleTabClick(id); setIsMoreMenuOpen(false); }} />
                      <DropdownItem id="learning" icon={BookOpen} label="Edukasi" activeTab={activeTab} onClick={(id) => { handleTabClick(id); setIsMoreMenuOpen(false); }} />
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsLocationModalOpen(true)}
              className="hidden sm:flex items-center gap-2 glass px-4 py-2 rounded-full text-sm hover:bg-white/10 transition-colors"
            >
              <MapPin size={16} className="text-blue-400" />
              <span className="max-w-[120px] truncate">{locationName}</span>
            </button>
            <button 
              className="md:hidden p-2 text-white/70"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Location Modal */}
      <AnimatePresence>
        {isLocationModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-[#0a0f1a] border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <MapPin className="text-blue-400" /> Atur Lokasi
                </h3>
                <button onClick={() => setIsLocationModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="relative flex items-center">
                  <div className="absolute left-3 flex items-center pointer-events-none">
                    <Search className="text-white/40" size={18} />
                  </div>
                  <input
                    type="text"
                    placeholder="Cari kota atau negara..."
                    value={searchLocationQuery}
                    onChange={(e) => setSearchLocationQuery(e.target.value)}
                    onKeyDown={async (e) => {
                      if (e.key === 'Enter' && searchLocationQuery) {
                        try {
                          const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchLocationQuery)}`);
                          const data = await res.json();
                          if (data && data.length > 0) {
                            changeLocation(parseFloat(data[0].lat), parseFloat(data[0].lon));
                            setIsLocationModalOpen(false);
                            setSearchLocationQuery('');
                          } else {
                            alert('Lokasi tidak ditemukan');
                          }
                        } catch (err) {
                          console.error('Error searching location', err);
                        }
                      }
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                  />
                  <p className="text-xs text-white/40 mt-2 ml-1">Tekan Enter untuk mencari</p>
                </div>
                
                <div className="pt-4 border-t border-white/10">
                  <p className="text-sm text-white/60 mb-3">Lokasi Populer</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { name: 'Jakarta', lat: -6.2088, lng: 106.8456 },
                      { name: 'Bandung', lat: -6.9175, lng: 107.6191 },
                      { name: 'Surabaya', lat: -7.2504, lng: 112.7688 },
                      { name: 'Bali', lat: -8.4095, lng: 115.1889 },
                      { name: 'Tokyo', lat: 35.6762, lng: 139.6503 },
                      { name: 'New York', lat: 40.7128, lng: -74.0060 }
                    ].map(loc => (
                      <button
                        key={loc.name}
                        onClick={() => {
                          changeLocation(loc.lat, loc.lng);
                          setIsLocationModalOpen(false);
                        }}
                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm transition-colors"
                      >
                        {loc.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-6 top-24 z-[110] md:hidden"
          >
            <GlassCard className="flex flex-col gap-4 p-6">
              <NavItem id="home" icon={HomeIcon} label="Beranda" activeTab={activeTab} onClick={handleTabClick} />
              <NavItem id="observation" icon={MapIcon} label="Peta Langit" activeTab={activeTab} onClick={handleTabClick} />
              <NavItem id="moon" icon={Moon} label="Fase Bulan" activeTab={activeTab} onClick={handleTabClick} />
              <NavItem id="articles" icon={Newspaper} label="Artikel" activeTab={activeTab} onClick={handleTabClick} />
              <NavItem id="learning" icon={BookOpen} label="Edukasi" activeTab={activeTab} onClick={handleTabClick} />
              
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsLocationModalOpen(true);
                }}
                className="flex items-center gap-2 px-4 py-2 mt-2 rounded-xl bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors"
              >
                <MapPin size={16} className="text-blue-400" />
                <span className="truncate">{locationName}</span>
              </button>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <Home 
              key="home" 
              locationName={locationName} 
              currentBortle={currentBortle} 
              setActiveTab={setActiveTab} 
              onFocusObject={setFocusedObject}
            />
          )}

          {activeTab === 'observation' && (
            <motion.div
              key="observation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col gap-8 h-[calc(100vh-200px)] min-h-[600px]"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-display font-bold">Peta Langit 360°</h2>
                  <p className="text-white/50 text-sm mt-1">Gunakan mouse/sentuhan untuk memutar pandangan langit.</p>
                </div>
                <div className="text-sm text-white/40 flex items-center gap-3 glass px-4 py-2 rounded-full">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Real-time
                  </div>
                  <div className="w-px h-4 bg-white/10" />
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-blue-400" />
                    {locationName}
                  </div>
                </div>
              </div>

              <div className="flex-1 relative glass rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <SkyMap 
                  location={location} 
                  locationName={locationName} 
                  terrainType={terrainType} 
                  currentBortle={currentBortle} 
                  focusedObject={focusedObject}
                  weatherData={weatherData}
                />
              </div>
            </motion.div>
          )}

          {activeTab === 'articles' && (
            <motion.div
              key="articles"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-3xl font-display font-bold">Artikel Astronomi</h2>
                <div className="flex items-center gap-2 text-sm text-white/40">
                  Urutkan: <span className="text-white">Terbaru</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoadingArticles ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <GlassCard key={i} className="flex flex-col h-full overflow-hidden p-0 animate-pulse">
                      <div className="w-full h-48 bg-white/5" />
                      <div className="p-6 flex flex-col flex-1 gap-4">
                        <div className="w-1/3 h-4 bg-white/10 rounded" />
                        <div className="w-full h-6 bg-white/10 rounded" />
                        <div className="w-full h-16 bg-white/10 rounded" />
                        <div className="w-full h-10 bg-white/10 rounded mt-auto" />
                      </div>
                    </GlassCard>
                  ))
                ) : (
                  sortedArticles.map((article) => (
                    <GlassCard key={article.id} hover className="flex flex-col h-full overflow-hidden p-0">
                      <img 
                        src={article.image} 
                        alt={article.title} 
                        className="w-full h-48 object-cover opacity-80 hover:opacity-100 transition-opacity"
                        referrerPolicy="no-referrer"
                      />
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] uppercase tracking-widest font-bold text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded">
                            {article.category}
                          </span>
                          <span className="text-xs text-white/40">{article.date}</span>
                        </div>
                        <h3 className="text-xl font-bold mb-3 line-clamp-2">{article.title}</h3>
                        <p className="text-white/60 text-sm mb-6 line-clamp-3 flex-1">
                          {article.excerpt}
                        </p>
                        <button 
                          onClick={() => handleArticleClick(article)}
                          className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-bold"
                        >
                          Baca Selengkapnya
                        </button>
                      </div>
                    </GlassCard>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'learning' && (
            <motion.div
              key="learning"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8 md:space-y-12"
            >
              <div className="text-center max-w-2xl mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Pusat Pembelajaran</h2>
                <p className="text-white/60 text-sm md:text-base">
                  Dari dasar-dasar pengamatan hingga teori astrofisika yang kompleks, temukan semua yang perlu Anda ketahui tentang alam semesta.
                </p>
              </div>

              <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Navigation */}
                <div className="w-full lg:w-1/3 flex flex-col gap-3">
                  {learningModules.map((module) => (
                    <button
                      key={module.id}
                      onClick={() => {
                        setActiveModuleId(module.id);
                        setExpandedTopic(null); // Reset expanded topic when switching modules
                      }}
                      className={`w-full text-left p-4 md:p-5 rounded-2xl transition-all border ${
                        activeModuleId === module.id 
                          ? 'bg-white/10 border-white/20 shadow-lg' 
                          : 'bg-white/5 border-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          activeModuleId === module.id 
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                            : 'bg-black/20 text-white/40 border border-white/5'
                        }`}>
                          {module.id === 'l1' && <Telescope size={24} />}
                          {module.id === 'l2' && <Star size={24} />}
                          {module.id === 'l3' && <Orbit size={24} />}
                          {module.id === 'l4' && <BookOpen size={24} />}
                        </div>
                        <div>
                          <h3 className={`font-bold text-base md:text-lg transition-colors ${activeModuleId === module.id ? 'text-white' : 'text-white/80'}`}>
                            {module.title}
                          </h3>
                          <p className="text-xs md:text-sm text-white/50 line-clamp-1 mt-0.5">
                            {module.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Main Content Area */}
                <div className="w-full lg:w-2/3">
                  <AnimatePresence mode="wait">
                    {learningModules.map((module) => module.id === activeModuleId && (
                      <motion.div
                        key={module.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="glass rounded-3xl p-6 md:p-10 border border-white/10"
                      >
                        <div className="flex items-start gap-6 mb-8">
                          <div className="hidden md:flex w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 items-center justify-center shrink-0 border border-white/10">
                            {module.id === 'l1' && <Telescope className="text-blue-400" size={32} />}
                            {module.id === 'l2' && <Star className="text-purple-400" size={32} />}
                            {module.id === 'l3' && <Orbit className="text-pink-400" size={32} />}
                            {module.id === 'l4' && <BookOpen className="text-indigo-400" size={32} />}
                          </div>
                          <div>
                            <h2 className="text-2xl md:text-3xl font-display font-bold mb-3">{module.title}</h2>
                            <p className="text-white/60 text-sm md:text-base leading-relaxed">
                              {module.description}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h3 className="text-lg font-bold text-white/90 mb-4 flex items-center gap-2">
                            <BookOpen size={18} className="text-blue-400" />
                            Materi Pembelajaran
                          </h3>
                          <div className="flex flex-col gap-3">
                            {module.topics.map((topic, idx) => {
                              const topicId = `${module.id}-${idx}`;
                              const isExpanded = expandedTopic === topicId;
                              return (
                                <div key={idx} className={`flex flex-col text-sm text-white/80 rounded-xl overflow-hidden border transition-colors ${isExpanded ? 'bg-white/10 border-white/20' : 'bg-black/20 border-white/5 hover:border-white/10'}`}>
                                  <button 
                                    onClick={() => setExpandedTopic(isExpanded ? null : topicId)}
                                    className="flex items-center justify-between p-4 md:p-5 transition-colors text-left w-full group"
                                  >
                                    <div className="flex items-center gap-3 font-medium text-base">
                                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${isExpanded ? 'bg-blue-500/20 text-blue-400' : 'bg-white/5 text-white/40 group-hover:text-white/60'}`}>
                                        {idx + 1}
                                      </div>
                                      <span className={isExpanded ? 'text-white' : 'text-white/80'}>{topic.title}</span>
                                    </div>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isExpanded ? 'bg-white/10 text-white' : 'bg-transparent text-white/40 group-hover:bg-white/5'}`}>
                                      <ChevronRight size={18} className={`transform transition-transform duration-300 ${isExpanded ? 'rotate-90 text-blue-400' : ''}`} />
                                    </div>
                                  </button>
                                  <AnimatePresence>
                                    {isExpanded && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        className="px-4 md:px-5 pb-5 text-white/60 leading-relaxed text-sm md:text-base"
                                      >
                                        <div className="pt-4 border-t border-white/10">
                                          {topic.content}
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'moon' && (
            <MoonCalendar />
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <Star className="text-blue-400" size={24} />
            <span className="text-xl font-display font-bold">STELLARIS</span>
          </div>
          <p className="text-white/30 text-sm">
            © 2026 Stellaris Astronomy. Menjelajahi alam semesta bersama.
          </p>
          <div className="flex gap-6 text-white/40 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privasi</a>
            <a href="#" className="hover:text-white transition-colors">Syarat</a>
            <a href="#" className="hover:text-white transition-colors">Kontak</a>
          </div>
        </div>
      </footer>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedArticle(null);
                setIsFetchingFullContent(false);
              }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl max-h-[80vh] overflow-y-auto glass rounded-3xl"
            >
              <button 
                onClick={() => {
                  setSelectedArticle(null);
                  setIsFetchingFullContent(false);
                }}
                className="absolute top-6 right-6 p-2 rounded-full bg-black/20 hover:bg-black/40 transition-colors z-10"
              >
                <X size={20} />
              </button>
              
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={selectedArticle.image} 
                  alt={selectedArticle.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              
              <div className="p-8 md:p-12">
                <div className="mb-10">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-black text-blue-400 bg-blue-400/10 px-4 py-1.5 rounded-full border border-blue-400/20">
                      {selectedArticle.category}
                    </span>
                    <div className="h-px w-8 bg-white/10" />
                    <span className="text-xs font-medium text-white/40 tracking-wider uppercase">{selectedArticle.date}</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight tracking-tight text-white drop-shadow-sm">
                    {selectedArticle.title}
                  </h2>
                </div>
                
                {/* Action Toolbar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 rounded-2xl bg-white/[0.03] border border-white/10 mb-10">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-white/30">Opsi Artikel</span>
                    <p className="text-xs text-white/50">Sesuaikan tampilan konten Anda</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {selectedArticle.url && (
                      <button 
                        onClick={handleScrape}
                        disabled={isFetchingFullContent || isSummarizing || isTranslating || selectedArticle.isScraped}
                        className={`group flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50 ${
                          selectedArticle.isScraped 
                            ? 'bg-blue-500/20 border border-blue-500/40 text-blue-300' 
                            : 'bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 hover:border-blue-500/40 text-blue-400'
                        }`}
                      >
                        <Zap size={14} className={selectedArticle.isScraped ? "" : "group-hover:scale-110 transition-transform"} />
                        {selectedArticle.isScraped ? 'Konten Lengkap' : 'Ambil Lengkap'}
                      </button>
                    )}
                    <button 
                      onClick={handleSummarize}
                      disabled={isFetchingFullContent || isSummarizing || isTranslating || selectedArticle.isSummarized}
                      className={`group flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50 ${
                        selectedArticle.isSummarized 
                          ? 'bg-purple-500/20 border border-purple-500/40 text-purple-300' 
                          : 'bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 hover:border-purple-500/40 text-purple-400'
                      }`}
                    >
                      <FileText size={14} className={selectedArticle.isSummarized ? "" : "group-hover:scale-110 transition-transform"} />
                      {selectedArticle.isSummarized ? 'Sudah Dirangkum' : 'Rangkum'}
                    </button>
                    <button 
                      onClick={handleTranslate}
                      disabled={isFetchingFullContent || isSummarizing || isTranslating}
                      className="group flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400 text-xs font-bold transition-all disabled:opacity-50"
                    >
                      <Languages size={14} className="group-hover:scale-110 transition-transform" />
                      Terjemahkan
                    </button>
                  </div>
                </div>
                
                <div className="prose prose-invert max-w-none">
                  {isFetchingFullContent || isSummarizing || isTranslating ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-6 text-white/50 bg-white/[0.02] rounded-3xl border border-dashed border-white/10">
                      <div className="relative">
                        <Loader2 size={48} className="animate-spin text-blue-400" />
                        <Sparkles size={16} className="absolute -top-1 -right-1 text-blue-300 animate-pulse" />
                      </div>
                      <div className="text-center space-y-2">
                        <p className="text-sm font-bold tracking-widest uppercase text-blue-400">{aiStatus}</p>
                        <p className="text-xs text-white/30">Sedang memproses permintaan Anda...</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-10">
                      <div className="text-white/80 leading-relaxed text-lg font-light selection:bg-blue-500/30">
                        <Markdown>{selectedArticle.content}</Markdown>
                      </div>
                      
                      {selectedArticle.url && (
                        <div className="pt-10 border-t border-white/5 flex items-center justify-between">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] uppercase tracking-widest font-bold text-white/20">Sumber Artikel</span>
                            <p className="text-xs text-white/40">Diterbitkan oleh {selectedArticle.category}</p>
                          </div>
                          <a 
                            href={selectedArticle.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium transition-all"
                          >
                            Baca Artikel Asli
                            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
