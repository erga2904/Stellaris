import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Info, 
  Moon as MoonIcon, 
  Calendar as CalendarIcon,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { GlassCard } from './GlassCard';
import { getMoonPhase, getPhaseName, getMoonDistance } from '../utils/astronomy';

const MOON_PHASES_INFO = [
  {
    name: 'Bulan Baru',
    description: 'Bulan berada di antara Bumi dan Matahari, sehingga sisi yang menghadap Bumi tidak menerima cahaya matahari langsung.',
    significance: 'Waktu terbaik untuk pengamatan bintang karena langit sangat gelap.',
    icon: '🌑'
  },
  {
    name: 'Bulan Sabit Awal',
    description: 'Bagian kecil Bulan mulai terlihat di sebelah kanan saat Bulan bergerak menjauhi garis lurus Bumi-Matahari.',
    significance: 'Simbol awal bulan baru dalam banyak kalender lunar.',
    icon: '🌒'
  },
  {
    name: 'Kuartal Pertama',
    description: 'Setengah bagian kanan Bulan terlihat tersinari. Bulan telah menempuh seperempat orbitnya.',
    significance: 'Terlihat paling baik di sore hari dan terbenam sekitar tengah malam.',
    icon: '🌓'
  },
  {
    name: 'Bulan Cembung Awal',
    description: 'Lebih dari setengah bagian Bulan tersinari, namun belum mencapai fase purnama.',
    significance: 'Kecerahan mulai meningkat secara signifikan.',
    icon: '🌔'
  },
  {
    name: 'Bulan Purnama',
    description: 'Bumi berada di antara Bulan dan Matahari. Seluruh sisi Bulan yang menghadap Bumi tersinari.',
    significance: 'Langit malam sangat terang, kurang ideal untuk melihat objek redup.',
    icon: '🌕'
  },
  {
    name: 'Bulan Cembung Akhir',
    description: 'Bagian yang tersinari mulai berkurang, menyisakan lebih dari setengah bagian di sebelah kiri.',
    significance: 'Terbit setelah matahari terbenam dan terlihat hingga pagi hari.',
    icon: '🌖'
  },
  {
    name: 'Kuartal Terakhir',
    description: 'Setengah bagian kiri Bulan terlihat tersinari. Bulan telah menempuh tiga perempat orbitnya.',
    significance: 'Terbit sekitar tengah malam dan terlihat tinggi di langit saat fajar.',
    icon: '🌗'
  },
  {
    name: 'Bulan Sabit Akhir',
    description: 'Hanya bagian kecil di sebelah kiri yang tersinari sebelum kembali ke fase Bulan Baru.',
    significance: 'Sering terlihat sangat indah di langit timur sebelum matahari terbit.',
    icon: '🌘'
  }
];

export const MoonCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date | null>(new Date());

  const monthData = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay(); // 0 (Sun) to 6 (Sat)
    
    const days = [];
    
    // Padding for previous month
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    
    return days;
  }, [currentDate]);

  const changeMonth = (offset: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1);
    setCurrentDate(newDate);
    setSelectedDay(null);
  };

  const monthName = currentDate.toLocaleString('id-ID', { month: 'long', year: 'numeric' });
  
  const selectedPhaseDay = selectedDay ? getMoonPhase(selectedDay) : null;
  const selectedPhaseName = selectedPhaseDay ? getPhaseName(selectedPhaseDay) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 pb-12"
    >
      <div className="flex flex-col md:flex-row gap-8">
        {/* Calendar Section */}
        <div className="flex-1">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
                  <CalendarIcon size={20} />
                </div>
                <h3 className="text-xl font-bold font-display">{monthName}</h3>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => changeMonth(-1)}
                  className="p-2 rounded-full hover:bg-white/5 transition-colors text-white/70 hover:text-white"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={() => setCurrentDate(new Date())}
                  className="px-3 py-1 text-xs font-bold uppercase tracking-widest text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Hari Ini
                </button>
                <button 
                  onClick={() => changeMonth(1)}
                  className="p-2 rounded-full hover:bg-white/5 transition-colors text-white/70 hover:text-white"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(day => (
                <div key={day} className="text-center text-[10px] font-bold uppercase tracking-widest text-white/30 py-2">
                  {day}
                </div>
              ))}
              {monthData.map((date, index) => {
                if (!date) return <div key={`pad-${index}`} className="aspect-square" />;
                
                const isToday = date.toDateString() === new Date().toDateString();
                const isSelected = selectedDay?.toDateString() === date.toDateString();
                const phaseDay = getMoonPhase(date);
                
                return (
                  <button
                    key={date.toISOString()}
                    onClick={() => setSelectedDay(date)}
                    className={`relative aspect-square rounded-xl flex flex-col items-center justify-center transition-all group ${
                      isSelected 
                        ? 'bg-blue-500/30 border border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.2)]' 
                        : 'hover:bg-white/5 border border-transparent'
                    } ${isToday && !isSelected ? 'border-white/20' : ''}`}
                  >
                    <span className={`text-xs font-mono mb-1 ${isSelected ? 'text-white' : 'text-white/60'}`}>
                      {date.getDate()}
                    </span>
                    <div className="text-lg leading-none opacity-80 group-hover:opacity-100 transition-opacity">
                      {getMoonEmoji(phaseDay)}
                    </div>
                    {isToday && (
                      <div className="absolute bottom-1 w-1 h-1 rounded-full bg-blue-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Info Section */}
        <div className="w-full md:w-80 shrink-0">
          <AnimatePresence mode="wait">
            {selectedDay ? (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <GlassCard className="p-6 h-full border-blue-500/20 bg-gradient-to-b from-blue-500/5 to-transparent">
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-4">{getMoonEmoji(selectedPhaseDay!)}</div>
                    <h4 className="text-2xl font-display font-bold text-white mb-1">{selectedPhaseName}</h4>
                    <p className="text-xs text-white/40 uppercase tracking-widest font-bold">
                      {selectedDay.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <h5 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2">Siklus Lunar</h5>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-white/70 leading-relaxed">
                          Hari ke-{selectedPhaseDay?.toFixed(1)} dari 29.5 hari
                        </p>
                        <div className="flex flex-col items-end">
                          <span className="text-[9px] font-bold text-white/30 uppercase tracking-tighter">Jarak</span>
                          <span className="text-xs font-mono text-white">
                            {getMoonDistance(selectedDay).toLocaleString('id-ID')} km
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <h5 className="text-[10px] font-bold text-purple-400 uppercase tracking-widest mb-2">Tips Pengamatan</h5>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {getObservationTip(selectedPhaseDay!)}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex items-center justify-center p-8 text-center glass rounded-3xl border border-dashed border-white/10"
              >
                <div className="space-y-4">
                  <MoonIcon size={40} className="mx-auto text-white/20" />
                  <p className="text-sm text-white/40">Pilih tanggal untuk melihat detail fase bulan</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Educational Content */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
            <Info size={20} />
          </div>
          <h3 className="text-2xl font-bold font-display">Memahami Fase Bulan</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOON_PHASES_INFO.map((phase, index) => (
            <GlassCard key={index} className="p-5 hover:bg-white/5 transition-colors group">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">{phase.icon}</div>
              <h4 className="text-lg font-bold mb-2 text-white">{phase.name}</h4>
              <p className="text-xs text-white/60 leading-relaxed mb-4">{phase.description}</p>
              <div className="pt-4 border-t border-white/5">
                <p className="text-[10px] font-bold text-blue-400/70 uppercase tracking-wider mb-1">Signifikansi</p>
                <p className="text-[10px] text-white/40 italic">{phase.significance}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Fun Fact */}
      <GlassCard className="p-8 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-transparent border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles size={120} />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Sparkles size={20} className="text-amber-400" /> Tahukah Anda?
          </h4>
          <p className="text-white/70 leading-relaxed">
            Bulan selalu menunjukkan sisi yang sama ke Bumi. Ini disebut "penguncian pasang surut" (tidal locking). 
            Meskipun kita melihat fase yang berbeda, itu hanyalah perubahan sudut cahaya matahari yang mengenai sisi yang sama tersebut. 
            "Sisi jauh" bulan baru benar-benar terlihat oleh manusia saat misi Luna 3 milik Uni Soviet mengambil fotonya pada tahun 1959.
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
};

function getMoonEmoji(day: number) {
  if (day < 1.84) return '🌑';
  if (day < 5.53) return '🌒';
  if (day < 9.22) return '🌓';
  if (day < 12.91) return '🌔';
  if (day < 16.61) return '🌕';
  if (day < 20.30) return '🌖';
  if (day < 23.99) return '🌗';
  if (day < 27.68) return '🌘';
  return '🌑';
}

function getObservationTip(day: number) {
  if (day < 1.84) return 'Langit sangat gelap. Waktu terbaik untuk melihat galaksi dan nebula yang redup.';
  if (day < 9.22) return 'Kawah bulan terlihat sangat detail di sepanjang garis terminator (batas cahaya dan bayangan).';
  if (day < 16.61) return 'Bulan sangat terang. Gunakan filter bulan pada teleskop Anda untuk mengurangi silau.';
  if (day < 23.99) return 'Bulan terbit larut malam. Bagus untuk pengamatan planet di dini hari.';
  return 'Bulan sangat tipis. Tantang diri Anda untuk menemukannya sesaat sebelum matahari terbit.';
}
