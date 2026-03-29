import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { getMoonPhase, getPhaseName, getMoonDistance } from '../utils/astronomy';

interface MoonPhaseProps {
  date?: Date;
  size?: number;
}

export const MoonPhase: React.FC<MoonPhaseProps> = ({ date = new Date(), size = 120 }) => {
  const phaseDay = getMoonPhase(date);
  const phasePercent = (phaseDay / 29.53) * 100;
  const phaseName = getPhaseName(phaseDay);
  const moonDistance = getMoonDistance(date);

  // Animation logic for the "frosted" shadow covering the moon
  // 0% is full moon, 50% is new moon, 100% is full moon again
  // We'll use a simplified SVG mask animation
  const shadowX = useMemo(() => {
    if (phasePercent <= 50) {
      return phasePercent * 2; // 0 to 100
    } else {
      return (phasePercent - 50) * 2 - 100; // -100 to 0
    }
  }, [phasePercent]);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative mb-4" style={{ width: size, height: size }}>
        {/* The Moon Base with Pulsating Glow and Slow Rotation */}
        <motion.div 
          animate={{ 
            rotate: 360,
            boxShadow: [
              "0 0 20px rgba(255,255,255,0.1)",
              "0 0 50px rgba(255,255,255,0.3)",
              "0 0 20px rgba(255,255,255,0.1)"
            ]
          }}
          transition={{ 
            rotate: { duration: 180, repeat: Infinity, ease: "linear" },
            boxShadow: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 overflow-hidden"
        >
          {/* Crater details - inside the rotating base */}
          <div className="absolute top-1/4 left-1/4 w-[12.5%] h-[12.5%] rounded-full bg-black/10" />
          <div className="absolute top-1/2 left-1/2 w-[18.75%] h-[18.75%] rounded-full bg-black/10" />
          <div className="absolute bottom-1/4 right-1/3 w-[9.375%] h-[9.375%] rounded-full bg-black/10" />
          <div className="absolute top-1/3 right-1/4 w-[6%] h-[6%] rounded-full bg-black/5" />
          <div className="absolute bottom-1/3 left-1/3 w-[8%] h-[8%] rounded-full bg-black/5" />
        </motion.div>
        
        {/* The Shadow (Animated) - Stays fixed relative to the viewer */}
        <motion.div 
          initial={false}
          animate={{ x: `${shadowX}%` }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-[#050508] opacity-90 blur-[2px] pointer-events-none"
          style={{ 
            left: phasePercent > 50 ? 'auto' : 0,
            right: phasePercent > 50 ? 0 : 'auto',
            width: '100%'
          }}
        />

        {/* Surface Texture Overlay (Fixed) */}
        <div className="absolute inset-0 rounded-full bg-white/5 mix-blend-overlay pointer-events-none" />
      </div>
      {size >= 100 && (
        <div className="text-center">
          <h3 className="text-xl font-bold font-display mb-1">{phaseName}</h3>
          <p className="text-sm text-white/60 mb-1">Hari ke-{phaseDay.toFixed(1)} dari siklus 29.5 hari</p>
          <div className="flex items-center justify-center gap-2 mt-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Jarak</span>
            <span className="text-xs font-mono text-white">{moonDistance.toLocaleString('id-ID')} km</span>
          </div>
        </div>
      )}
    </div>
  );
};
