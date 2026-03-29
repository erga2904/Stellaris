import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { celestialObjects, CelestialObject, constellations } from '../data/astronomyData';
import { Telescope, X, Compass, Search, Settings2, Eye, EyeOff, Grid3X3, Mountain, Star, Moon, Sun, Info, Map as MapIcon, Layers, Orbit, Sparkles, Plus, Minus, Cloud, CloudRain, CloudLightning, Wind, Thermometer, Zap } from 'lucide-react';
import { AstronomicalEvents } from './AstronomicalEvents';
import { LocationData } from '../hooks/useLocation';
import { WeatherData } from '../services/weatherService';

interface SkyMapProps {
  location: LocationData | null;
  locationName: string;
  terrainType: 'city' | 'mountains';
  currentBortle: number;
  focusedObject?: CelestialObject | null;
  weatherData?: WeatherData | null;
}

export const SkyMap: React.FC<SkyMapProps> = ({ location, locationName, terrainType, currentBortle, focusedObject, weatherData }) => {
  const [time, setTime] = useState(new Date());
  const [selectedObject, setSelectedObject] = useState<CelestialObject | null>(null);
  const [drift, setDrift] = useState(0);
  const [isGlowing, setIsGlowing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Viewport state for 360-degree panning
  const [viewAz, setViewAz] = useState(180); // Center on South by default
  const [viewAlt, setViewAlt] = useState(30); // Slight upward tilt
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, az: 0, alt: 0 });

  // Filter/Toggle states
  const [showAtmosphere, setShowAtmosphere] = useState(() => localStorage.getItem('sky_showAtmosphere') !== 'false');
  const [showAzimuthalGrid, setShowAzimuthalGrid] = useState(() => localStorage.getItem('sky_showAzimuthalGrid') !== 'false');
  const [showEquatorialGrid, setShowEquatorialGrid] = useState(() => localStorage.getItem('sky_showEquatorialGrid') === 'true');
  const [showLandscape, setShowLandscape] = useState(() => localStorage.getItem('sky_showLandscape') !== 'false');
  const [showConstellations, setShowConstellations] = useState(() => localStorage.getItem('sky_showConstellations') !== 'false');
  const [isNightMode, setIsNightMode] = useState(() => localStorage.getItem('sky_isNightMode') === 'true');
  const [showDeepSky, setShowDeepSky] = useState(() => localStorage.getItem('sky_showDeepSky') !== 'false');
  const [showPlanets, setShowPlanets] = useState(() => localStorage.getItem('sky_showPlanets') !== 'false');
  const [showStars, setShowStars] = useState(() => localStorage.getItem('sky_showStars') !== 'false');
  const [showGalaxies, setShowGalaxies] = useState(() => localStorage.getItem('sky_showGalaxies') !== 'false');
  const [showComets, setShowComets] = useState(() => localStorage.getItem('sky_showComets') !== 'false');
  const [showBlackHoles, setShowBlackHoles] = useState(() => localStorage.getItem('sky_showBlackHoles') !== 'false');
  const [showNebulae, setShowNebulae] = useState(() => localStorage.getItem('sky_showNebulae') !== 'false');
  const [showStarClusters, setShowStarClusters] = useState(() => localStorage.getItem('sky_showStarClusters') !== 'false');
  const [showSupernovaRemnants, setShowSupernovaRemnants] = useState(() => localStorage.getItem('sky_showSupernovaRemnants') !== 'false');
  const [showMilkyWay, setShowMilkyWay] = useState(() => localStorage.getItem('sky_showMilkyWay') !== 'false');
  const [showLabels, setShowLabels] = useState(() => localStorage.getItem('sky_showLabels') !== 'false');
  const [zoom, setZoom] = useState(() => {
    const saved = localStorage.getItem('sky_zoom');
    return saved ? parseFloat(saved) : 1.0;
  });
  const [showSettings, setShowSettings] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Persistence Effects
  useEffect(() => { localStorage.setItem('sky_showAtmosphere', showAtmosphere.toString()); }, [showAtmosphere]);
  useEffect(() => { localStorage.setItem('sky_showAzimuthalGrid', showAzimuthalGrid.toString()); }, [showAzimuthalGrid]);
  useEffect(() => { localStorage.setItem('sky_showEquatorialGrid', showEquatorialGrid.toString()); }, [showEquatorialGrid]);
  useEffect(() => { localStorage.setItem('sky_showLandscape', showLandscape.toString()); }, [showLandscape]);
  useEffect(() => { localStorage.setItem('sky_showConstellations', showConstellations.toString()); }, [showConstellations]);
  useEffect(() => { localStorage.setItem('sky_isNightMode', isNightMode.toString()); }, [isNightMode]);
  useEffect(() => { localStorage.setItem('sky_showDeepSky', showDeepSky.toString()); }, [showDeepSky]);
  useEffect(() => { localStorage.setItem('sky_showPlanets', showPlanets.toString()); }, [showPlanets]);
  useEffect(() => { localStorage.setItem('sky_showStars', showStars.toString()); }, [showStars]);
  useEffect(() => { localStorage.setItem('sky_showGalaxies', showGalaxies.toString()); }, [showGalaxies]);
  useEffect(() => { localStorage.setItem('sky_showComets', showComets.toString()); }, [showComets]);
  useEffect(() => { localStorage.setItem('sky_showBlackHoles', showBlackHoles.toString()); }, [showBlackHoles]);
  useEffect(() => { localStorage.setItem('sky_showNebulae', showNebulae.toString()); }, [showNebulae]);
  useEffect(() => { localStorage.setItem('sky_showStarClusters', showStarClusters.toString()); }, [showStarClusters]);
  useEffect(() => { localStorage.setItem('sky_showSupernovaRemnants', showSupernovaRemnants.toString()); }, [showSupernovaRemnants]);
  useEffect(() => { localStorage.setItem('sky_showMilkyWay', showMilkyWay.toString()); }, [showMilkyWay]);
  useEffect(() => { localStorage.setItem('sky_showLabels', showLabels.toString()); }, [showLabels]);
  useEffect(() => { localStorage.setItem('sky_zoom', zoom.toString()); }, [zoom]);

  const getAdjustedPosition = (obj: { azimuth: number, altitude: number }) => {
    const hours = time.getHours() + time.getMinutes() / 60 + time.getSeconds() / 3600;
    const latOffset = location ? location.lat : -6.2;
    const lngOffset = location ? location.lng : 106.8;
    
    const timeAngle = (hours * 15 + lngOffset) % 360;
    const currentAz = (obj.azimuth + timeAngle + drift) % 360;
    
    const hourAngle = (currentAz - 180) * (Math.PI / 180);
    const currentAlt = obj.altitude + 40 * Math.cos(hourAngle) + (latOffset / 90) * 10;
    
    return { az: currentAz, alt: currentAlt };
  };

  // Handle focusing on an object from parent
  useEffect(() => {
    if (focusedObject) {
      const { az, alt } = getAdjustedPosition(focusedObject);
      setViewAz(az);
      setViewAlt(Math.max(10, Math.min(80, alt))); // Keep within comfortable viewing range
      setSelectedObject(focusedObject);
      setZoom(1.5); // Zoom in a bit
    }
  }, [focusedObject]);

  const getGlowColor = (color: string, alpha: number) => {
    if (color.startsWith('#') && color.length === 7) {
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    return color;
  };

  // Handle Panning
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, az: viewAz, alt: viewAlt };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    
    // Sensitivity factors
    const azSensitivity = 0.2;
    const altSensitivity = 0.2;
    
    setViewAz((dragStart.current.az - dx * azSensitivity + 360) % 360);
    setViewAlt(Math.max(-20, Math.min(90, dragStart.current.alt + dy * altSensitivity)));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  useEffect(() => {
    if (selectedObject) {
      setIsGlowing(true);
      const timer = setTimeout(() => setIsGlowing(false), 800);
      return () => clearTimeout(timer);
    }
  }, [selectedObject]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      setDrift(prev => (prev + 0.005) % 360); // Slower drift for better UX
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Generate static stars
  const [stars] = useState(() => 
    [...Array(600)].map(() => ({
      id: Math.random(),
      azimuth: Math.random() * 360,
      altitude: Math.random() * 90,
      size: Math.random() * 1.2 + 0.3,
      baseOpacity: Math.random() * 0.5 + 0.2,
      color: ['#ffffff', '#fff4ea', '#eaf4ff', '#fffce0'][Math.floor(Math.random() * 4)]
    }))
  );

  // Milky Way path points (simplified celestial coordinates)
  const milkyWayPoints = useRef([
    { az: 0, alt: 20 }, { az: 30, alt: 45 }, { az: 60, alt: 70 }, 
    { az: 90, alt: 85 }, { az: 120, alt: 70 }, { az: 150, alt: 45 }, 
    { az: 180, alt: 20 }, { az: 210, alt: 45 }, { az: 240, alt: 70 }, 
    { az: 270, alt: 85 }, { az: 300, alt: 70 }, { az: 330, alt: 45 }
  ]);

  // Canvas Starfield & Milky Way Rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const w = canvas.width = canvas.offsetWidth;
      const h = canvas.height = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const fovX = 120 / zoom;
      const fovY = 80 / zoom;

      // Draw Milky Way
      if (showMilkyWay) {
        const bortleOpacity = Math.max(0.02, 0.9 - (currentBortle * 0.1));
        const finalOpacity = bortleOpacity;

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        
        // 1. Main Diffuse Band (The "Glow")
        ctx.beginPath();
        milkyWayPoints.current.forEach((point, i) => {
          const currentAz = (point.az + drift * 0.5) % 360;
          let relAz = currentAz - viewAz;
          if (relAz > 180) relAz -= 360;
          if (relAz < -180) relAz += 360;

          const x = (0.5 + relAz / fovX) * w;
          const y = (0.5 - (point.alt - viewAlt) / fovY) * h;

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });

        const mainGradient = ctx.createLinearGradient(0, 0, w, h);
        mainGradient.addColorStop(0, `rgba(100, 130, 255, 0)`);
        mainGradient.addColorStop(0.5, `rgba(180, 190, 255, ${finalOpacity * 0.2})`);
        mainGradient.addColorStop(1, `rgba(100, 130, 255, 0)`);

        ctx.strokeStyle = mainGradient;
        ctx.lineWidth = w * 0.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.filter = 'blur(80px)';
        ctx.stroke();

        // 2. Dust Clouds (Darker patches/texture)
        ctx.globalCompositeOperation = 'source-over';
        milkyWayPoints.current.forEach((point, i) => {
          if (i % 2 !== 0) return;
          const currentAz = (point.az + drift * 0.5 + (i * 5)) % 360;
          let relAz = currentAz - viewAz;
          if (relAz > 180) relAz -= 360;
          if (relAz < -180) relAz += 360;

          const x = (0.5 + relAz / fovX) * w;
          const y = (0.5 - (point.alt - viewAlt + (Math.sin(i) * 5)) / fovY) * h;

          const dustGrad = ctx.createRadialGradient(x, y, 0, x, y, w * 0.1);
          dustGrad.addColorStop(0, `rgba(10, 5, 20, ${finalOpacity * 0.4})`);
          dustGrad.addColorStop(1, 'rgba(10, 5, 20, 0)');
          
          ctx.fillStyle = dustGrad;
          ctx.filter = 'blur(40px)';
          ctx.beginPath();
          ctx.arc(x, y, w * 0.1, 0, Math.PI * 2);
          ctx.fill();
        });

        // 3. Galactic Core & Star Clusters
        ctx.globalCompositeOperation = 'screen';
        milkyWayPoints.current.forEach((point, i) => {
          if (i % 3 !== 0) return;
          const currentAz = (point.az + drift * 0.5) % 360;
          let relAz = currentAz - viewAz;
          if (relAz > 180) relAz -= 360;
          if (relAz < -180) relAz += 360;

          const x = (0.5 + relAz / fovX) * w;
          const y = (0.5 - (point.alt - viewAlt) / fovY) * h;

          // Core glow
          const coreGrad = ctx.createRadialGradient(x, y, 0, x, y, w * 0.2);
          coreGrad.addColorStop(0, `rgba(255, 220, 180, ${finalOpacity * 0.3})`);
          coreGrad.addColorStop(0.5, `rgba(255, 180, 120, ${finalOpacity * 0.1})`);
          coreGrad.addColorStop(1, 'rgba(255, 180, 120, 0)');
          
          ctx.fillStyle = coreGrad;
          ctx.filter = 'blur(30px)';
          ctx.beginPath();
          ctx.arc(x, y, w * 0.2, 0, Math.PI * 2);
          ctx.fill();

          // Tiny "star noise" in the band
          for(let j=0; j<20; j++) {
            const nx = x + (Math.random() - 0.5) * w * 0.3;
            const ny = y + (Math.random() - 0.5) * h * 0.2;
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * finalOpacity * 0.5})`;
            ctx.beginPath();
            ctx.arc(nx, ny, Math.random() * 0.8, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        ctx.restore();
      }

      stars.forEach(star => {
        const currentAz = (star.azimuth + drift) % 360;
        let relAz = currentAz - viewAz;
        if (relAz > 180) relAz -= 360;
        if (relAz < -180) relAz += 360;

        if (Math.abs(relAz) < fovX / 2 + 10 && Math.abs(star.altitude - viewAlt) < fovY / 2 + 10) {
          const x = (0.5 + relAz / fovX) * w;
          const y = (0.5 - (star.altitude - viewAlt) / fovY) * h;
          
          const twinkle = 0.8 + Math.sin(Date.now() * 0.002 + star.id * 100) * 0.2;
          
          ctx.beginPath();
          ctx.arc(x, y, star.size * Math.sqrt(zoom), 0, Math.PI * 2);
          ctx.fillStyle = star.color;
          ctx.globalAlpha = star.baseOpacity * twinkle;
          ctx.fill();
        }
      });
      
      requestAnimationFrame(render);
    };

    const animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [stars, viewAz, viewAlt, drift, zoom, showMilkyWay, currentBortle]);

  const filteredObjects = celestialObjects.filter(obj => {
    const matchesSearch = searchQuery === '' || 
                         obj.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         obj.type.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    // Type filtering
    if (obj.type === 'Planet' && !showPlanets) return false;
    if (obj.type === 'Star' && !showStars) return false;
    if (obj.type === 'Constellation' && !showConstellations) return false;
    
    // Deep Sky objects (Galaxies, Comets, Black Holes, Nebulae, Star Clusters, Supernova Remnants)
    const isDeepSky = obj.type === 'Galaxy' || obj.type === 'Comet' || obj.type === 'Black Hole' || obj.type === 'Nebula' || obj.type === 'Star Cluster' || obj.type === 'Supernova Remnant';
    if (isDeepSky && !showDeepSky) return false;
    
    if (obj.type === 'Galaxy' && !showGalaxies) return false;
    if (obj.type === 'Comet' && !showComets) return false;
    if (obj.type === 'Black Hole' && !showBlackHoles) return false;
    if (obj.type === 'Nebula' && !showNebulae) return false;
    if (obj.type === 'Star Cluster' && !showStarClusters) return false;
    if (obj.type === 'Supernova Remnant' && !showSupernovaRemnants) return false;
    
    return true;
  });

  // Calculate screen position based on viewAz and viewAlt
  const getScreenPos = (az: number, alt: number) => {
    // Relative azimuth (handle 360 wrap)
    let relAz = az - viewAz;
    if (relAz > 180) relAz -= 360;
    if (relAz < -180) relAz += 360;
    
    // Field of View (approximate)
    const fovX = 120 / zoom; // degrees
    const fovY = 80 / zoom;  // degrees
    
    const x = 50 + (relAz / fovX) * 100;
    const y = 50 - ((alt - viewAlt) / fovY) * 100;
    
    return { x, y, visible: Math.abs(relAz) < fovX/2 + 20 && Math.abs(alt - viewAlt) < fovY/2 + 20 };
  };

  const handleWheel = (e: React.WheelEvent) => {
    const zoomSpeed = 0.1;
    const newZoom = Math.max(0.5, Math.min(5.0, zoom - (e.deltaY / 1000) * zoom));
    setZoom(newZoom);
  };

  return (
    <div 
      className={`relative w-full h-full rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none transition-all duration-700 ${isNightMode ? 'filter sepia(1) saturate(2) hue-rotate(-50deg) brightness(0.7)' : ''}`}
      style={{ 
        background: showAtmosphere 
          ? 'radial-gradient(circle at 50% 100%, #1a2b4c 0%, #0a1526 40%, #020510 100%)' 
          : '#000000'
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onWheel={handleWheel}
    >
      {/* Night Mode Overlay (Extra Redness) */}
      {isNightMode && (
        <div className="absolute inset-0 bg-red-900/20 pointer-events-none z-[60] mix-blend-overlay" />
      )}
      
      {/* Search Bar */}
      <div className="absolute top-4 left-4 z-[110] w-full max-w-[240px] sm:max-w-sm">
        <div className="relative flex items-center">
          <div className="absolute left-3 flex items-center pointer-events-none">
            <Search className="text-white/50" size={16} />
          </div>
          <input
            type="text"
            placeholder="Cari objek langit..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-full py-2 pl-9 pr-10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 focus:bg-black/60 transition-all backdrop-blur-md"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 inset-y-0 flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Settings Toggle & Weather Widget */}
      <div className="absolute top-4 right-4 z-[110] flex flex-col items-end gap-3">
        {/* Weather Widget (Desktop) */}
        {weatherData && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="hidden sm:flex items-center gap-3 glass px-4 py-2 rounded-2xl border border-white/10 shadow-xl backdrop-blur-xl"
          >
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest leading-none mb-1">Cuaca Saat Ini</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white">{weatherData.temp}°C</span>
                <span className="text-[10px] text-white/50 font-medium">{weatherData.condition}</span>
              </div>
            </div>
            <div className="w-px h-8 bg-white/10 mx-1" />
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20">
              {weatherData.condition.toLowerCase().includes('hujan') ? <CloudRain className="text-blue-400" size={20} /> :
               weatherData.condition.toLowerCase().includes('petir') ? <CloudLightning className="text-amber-400" size={20} /> :
               weatherData.cloudCover > 50 ? <Cloud className="text-white/70" size={20} /> :
               <Sun className="text-amber-400" size={20} />}
            </div>
          </motion.div>
        )}

        <div className="flex gap-2">
          <button 
            onClick={() => {
              setViewAz(180);
              setViewAlt(30);
            }}
            className="p-2 rounded-full glass hover:bg-white/10 transition-all text-white/70 hover:text-white"
            title="Reset Pandangan"
          >
            <Compass size={20} />
          </button>
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2 rounded-full glass transition-all ${showSettings ? 'bg-blue-500/40 border-blue-500/50' : 'hover:bg-white/10'}`}
          >
            <Settings2 size={20} />
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="hidden sm:flex flex-col gap-2 glass p-1.5 rounded-2xl border border-white/10">
          <button 
            onClick={() => setZoom(prev => Math.min(5, prev + 0.5))}
            className="p-2.5 rounded-xl hover:bg-white/10 active:bg-white/20 transition-all text-white/70 hover:text-white"
            title="Perbesar"
          >
            <Search size={20} className="scale-110" />
          </button>
          <div className="w-full h-px bg-white/10" />
          <button 
            onClick={() => setZoom(prev => Math.max(0.5, prev - 0.5))}
            className="p-2.5 rounded-xl hover:bg-white/10 active:bg-white/20 transition-all text-white/70 hover:text-white"
            title="Perkecil"
          >
            <Search size={20} className="scale-90 opacity-70" />
          </button>
          <div className="w-full h-px bg-white/10" />
          <button 
            onClick={() => setZoom(1.0)}
            className="p-2.5 rounded-xl hover:bg-white/10 active:bg-white/20 transition-all text-white/70 hover:text-white text-[10px] font-bold"
            title="Reset Zoom"
          >
            1x
          </button>
        </div>
      </div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            onWheel={(e) => e.stopPropagation()}
            className="absolute top-16 right-4 z-[120] w-64 max-h-[80vh] overflow-y-auto glass p-4 rounded-2xl border border-white/10 space-y-4 shadow-2xl"
          >
            <h4 className="text-sm font-bold flex items-center justify-between gap-2 border-b border-white/10 pb-2">
              <span className="flex items-center gap-2">
                <Layers size={14} className="text-blue-400" /> Filter & Lapisan
              </span>
              <button onClick={() => setShowSettings(false)} className="text-white/50 hover:text-white">
                <X size={16} />
              </button>
            </h4>
            
            <div className="grid grid-cols-1 gap-2">
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest px-2 mb-1">Lapisan Langit</p>
              <ToggleItem active={showAtmosphere} onClick={() => setShowAtmosphere(!showAtmosphere)} icon={Sun} label="Atmosfer" />
              <ToggleItem active={showLandscape} onClick={() => setShowLandscape(!showLandscape)} icon={Mountain} label="Lansekap" />
              <ToggleItem active={showAzimuthalGrid} onClick={() => setShowAzimuthalGrid(!showAzimuthalGrid)} icon={Grid3X3} label="Grid Azimuthal" />
              <ToggleItem active={showEquatorialGrid} onClick={() => setShowEquatorialGrid(!showEquatorialGrid)} icon={Orbit} label="Grid Ekuatorial" />
              <ToggleItem active={showMilkyWay} onClick={() => setShowMilkyWay(!showMilkyWay)} icon={Sparkles} label="Bimasakti (Milky Way)" />
              <ToggleItem active={isNightMode} onClick={() => setIsNightMode(!isNightMode)} icon={Moon} label="Mode Malam (Merah)" />
              
              <div className="h-px bg-white/10 my-1" />
              <div className="flex items-center justify-between px-2 mb-1">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Filter Objek</p>
                <button 
                  onClick={() => {
                    setShowPlanets(true);
                    setShowStars(true);
                    setShowConstellations(true);
                    setShowGalaxies(true);
                    setShowComets(true);
                    setShowBlackHoles(true);
                    setShowNebulae(true);
                    setShowStarClusters(true);
                    setShowSupernovaRemnants(true);
                    setShowDeepSky(true);
                  }}
                  className="text-[9px] font-bold text-blue-400 hover:text-blue-300 uppercase tracking-tighter"
                >
                  Reset
                </button>
              </div>
              
              <ToggleItem active={showPlanets} onClick={() => setShowPlanets(!showPlanets)} icon={Orbit} label="Planet" />
              <ToggleItem active={showStars} onClick={() => setShowStars(!showStars)} icon={Star} label="Bintang" />
              <ToggleItem active={showConstellations} onClick={() => setShowConstellations(!showConstellations)} icon={Star} label="Rasi Bintang" />
              <ToggleItem active={showGalaxies} onClick={() => setShowGalaxies(!showGalaxies)} icon={Sparkles} label="Galaksi" />
              <ToggleItem active={showComets} onClick={() => setShowComets(!showComets)} icon={Telescope} label="Komet" />
              <ToggleItem active={showBlackHoles} onClick={() => setShowBlackHoles(!showBlackHoles)} icon={Orbit} label="Lubang Hitam" />
              <ToggleItem active={showNebulae} onClick={() => setShowNebulae(!showNebulae)} icon={Layers} label="Nebula" />
              <ToggleItem active={showStarClusters} onClick={() => setShowStarClusters(!showStarClusters)} icon={Sparkles} label="Gugus Bintang" />
              <ToggleItem active={showSupernovaRemnants} onClick={() => setShowSupernovaRemnants(!showSupernovaRemnants)} icon={Zap} label="Sisa Supernova" />
              <ToggleItem active={showDeepSky} onClick={() => setShowDeepSky(!showDeepSky)} icon={Layers} label="Semua Objek Jauh" />
              
              <div className="h-px bg-white/10 my-1" />
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest px-2 mb-1">Tampilan</p>
              <ToggleItem active={showLabels} onClick={() => setShowLabels(!showLabels)} icon={Info} label="Label Nama" />
            </div>
            <div className="mt-4">
              <AstronomicalEvents />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Azimuthal Grid */}
      {showAzimuthalGrid && (
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          {[0, 15, 30, 45, 60, 75, 90].map(alt => {
            const { y, visible } = getScreenPos(viewAz, alt);
            if (!visible) return null;
            return (
              <div 
                key={`alt-${alt}`} 
                className="absolute w-full border-t border-white/40 border-dashed" 
                style={{ top: `${y}%` }} 
              />
            );
          })}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(az => {
            const { x, visible } = getScreenPos(az, viewAlt);
            if (!visible) return null;
            return (
              <div 
                key={`az-${az}`} 
                className="absolute h-full border-l border-white/40 border-dashed" 
                style={{ left: `${x}%` }} 
              />
            );
          })}
        </div>
      )}

      {/* Equatorial Grid */}
      {showEquatorialGrid && (
        <svg className="absolute inset-0 pointer-events-none w-full h-full opacity-20">
          {/* Simplified Equatorial Grid: Draw a few circles and lines */}
          {[-60, -30, 0, 30, 60].map(dec => (
            <circle
              key={`dec-${dec}`}
              cx="50%"
              cy="50%"
              r={`${Math.max(0, 100 - Math.abs(dec))}%`}
              fill="none"
              stroke="#60a5fa"
              strokeDasharray="4 4"
            />
          ))}
          {[0, 45, 90, 135, 180, 225, 270, 315].map(ra => (
            <line
              key={`ra-${ra}`}
              x1="50%"
              y1="50%"
              x2={`${50 + 50 * Math.cos(ra * Math.PI / 180)}%`}
              y2={`${50 + 50 * Math.sin(ra * Math.PI / 180)}%`}
              stroke="#60a5fa"
              strokeDasharray="4 4"
            />
          ))}
        </svg>
      )}

      {/* Background Stars (Canvas) */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none w-full h-full"
      />

      {/* Constellations */}
      {showConstellations && (
        <svg className="absolute inset-0 pointer-events-none w-full h-full">
          {constellations.map(constellation => {
            const points: { x: number, y: number }[] = [];
            constellation.stars.forEach(starName => {
              const star = celestialObjects.find(s => s.name === starName);
              if (star) {
                const { az, alt } = getAdjustedPosition(star);
                const { x, y, visible } = getScreenPos(az, alt);
                if (visible) {
                  points.push({ x, y });
                }
              }
            });

            if (points.length < 2) return null;

            return (
              <g key={constellation.name}>
                {points.map((p, i) => {
                  if (i === 0) return null;
                  const prev = points[i - 1];
                  return (
                    <line
                      key={`${constellation.name}-${i}`}
                      x1={`${prev.x}%`}
                      y1={`${prev.y}%`}
                      x2={`${p.x}%`}
                      y2={`${p.y}%`}
                      stroke="rgba(255, 255, 255, 0.15)"
                      strokeWidth="1"
                      strokeDasharray="4 2"
                    />
                  );
                })}
                {/* Label for constellation */}
                <text
                  x={`${points[0].x}%`}
                  y={`${points[0].y - 2}%`}
                  fill="rgba(255, 255, 255, 0.3)"
                  fontSize="10"
                  className="font-bold uppercase tracking-widest"
                >
                  {constellation.name}
                </text>
              </g>
            );
          })}
        </svg>
      )}

      {/* Celestial Objects */}
      <div className="absolute inset-0">
        <AnimatePresence>
          {filteredObjects.map((obj) => {
            const { az, alt } = getAdjustedPosition(obj);
            const { x, y, visible } = getScreenPos(az, alt);
            if (!visible || (alt < -5 && showLandscape)) return null;

            return (
              <motion.div
                key={obj.name}
                className="absolute group cursor-pointer flex flex-col items-center justify-center"
                style={{ left: `${x}%`, top: `${y}%`, zIndex: Math.round(alt) }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                whileHover="hover"
                variants={{
                  hover: { scale: 1.2, zIndex: 100 }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedObject(obj);
                }}
              >
                {/* Dynamic Light Effect on Hover */}
                <motion.div
                  variants={{
                    initial: { opacity: 0, scale: 0.5 },
                    hover: { 
                      opacity: 0.4, 
                      scale: 1,
                      transition: { duration: 0.5, ease: "easeOut" }
                    }
                  }}
                  initial="initial"
                  className="absolute pointer-events-none rounded-full blur-2xl flex items-center justify-center"
                  style={{
                    background: `radial-gradient(circle, ${obj.color} 0%, transparent 70%)`,
                    width: `${obj.size * 25}px`,
                    height: `${obj.size * 25}px`,
                  }}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-full h-full rounded-full"
                    style={{
                      background: `radial-gradient(circle, ${obj.color} 0%, transparent 60%)`,
                    }}
                  />
                </motion.div>

                {/* Targeting Ring */}
                {selectedObject?.name === obj.name && (
                  <motion.div 
                    className="absolute rounded-full border border-dashed pointer-events-none"
                    style={{ 
                      borderColor: obj.color, 
                      width: `${obj.size * 4 + 20}px`, 
                      height: `${obj.size * 4 + 20}px` 
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                )}

                {/* Glare/Shine Effect */}
                <AnimatePresence>
                  {selectedObject?.name === obj.name && isGlowing && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: [0, 1, 0], scale: [0.5, 2.5, 3] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="absolute pointer-events-none flex items-center justify-center"
                    >
                      <div 
                        className="absolute w-8 h-8 rounded-full blur-md"
                        style={{ background: `radial-gradient(circle, white 0%, ${getGlowColor(obj.color, 0.4)} 50%, transparent 100%)` }}
                      />
                      {/* Flare Lines */}
                      <div className="absolute w-12 h-[1px] bg-white/40 blur-[0.5px]" />
                      <div className="absolute h-12 w-[1px] bg-white/40 blur-[0.5px]" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Object Body */}
                <div 
                  className={`rounded-full shadow-lg ${
                    obj.type === 'Galaxy' ? 'blur-[1px] scale-x-150' : 
                    obj.type === 'Nebula' ? 'blur-[4px] opacity-60 scale-125' :
                    obj.type === 'Black Hole' ? 'border-2 border-white/20' : 
                    obj.type === 'Star Cluster' ? 'blur-[0.5px] opacity-80' :
                    obj.type === 'Supernova Remnant' ? 'blur-[6px] opacity-40 scale-150 rotate-45' : ''
                  }`}
                  style={{ 
                    backgroundColor: obj.type === 'Black Hole' ? '#000000' : obj.color,
                    width: `${obj.size * 2}px`,
                    height: `${obj.size * 2}px`,
                    boxShadow: obj.type === 'Black Hole' 
                      ? `0 0 ${obj.size * 10}px rgba(255, 150, 50, 0.5), inset 0 0 ${obj.size * 2}px white`
                      : obj.type === 'Star Cluster'
                      ? `0 0 ${obj.size * 2}px ${obj.color}, 2px 2px 0 white, -2px -2px 0 white`
                      : `0 0 ${obj.size * 4}px ${obj.color}`
                  }}
                />
                
                {/* Label */}
                {showLabels && (
                  <span className="mt-2 text-[10px] font-medium text-white/90 bg-black/60 px-1.5 py-0.5 rounded backdrop-blur-sm whitespace-nowrap border border-white/10">
                    {obj.name}
                  </span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Atmospheric Haze at Horizon */}
      {showAtmosphere && (
        <div 
          className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none z-[105] transition-opacity duration-700"
          style={{ 
            background: `linear-gradient(to top, rgba(26, 43, 76, 0.8) 0%, rgba(10, 21, 38, 0.4) 40%, transparent 100%)`,
            opacity: Math.max(0, 1 - viewAlt / 40),
            transform: `translateY(${viewAlt * 2}px)`
          }}
        />
      )}

      {/* Landscape / Horizon */}
      {showLandscape && (
        <div className="absolute bottom-0 w-full h-full pointer-events-none overflow-hidden z-[110]">
          {/* Layer 1: Distant Background (Parallax) */}
          <div 
            className="absolute bottom-0 w-[400%] h-48 opacity-30 transition-transform duration-500"
            style={{ transform: `translateX(${(viewAz / 360) * -100}%) translateY(${viewAlt * 1.8}px) scaleY(0.7)` }}
          >
            <svg className="w-full h-full text-[#050a15] fill-current" preserveAspectRatio="none" viewBox="0 0 1000 100">
              {terrainType === 'city' ? (
                <path d="M0,100 L0,80 L20,80 L20,60 L40,60 L40,70 L60,70 L60,40 L80,40 L80,55 L100,55 L100,100 Z" />
              ) : (
                <path d="M0,100 L0,80 C50,80 100,60 150,65 C200,70 250,85 300,80 C350,75 400,45 450,50 C500,55 550,70 600,65 C650,60 700,35 750,40 C800,45 850,65 900,60 C950,55 1000,80 1000,80 L1000,100 Z" />
              )}
            </svg>
          </div>

          {/* Layer 2: Main Foreground */}
          <div 
            className="absolute bottom-0 w-[400%] h-64 transition-transform duration-300"
            style={{ transform: `translateX(${(viewAz / 360) * -100}%) translateY(${viewAlt * 2.5}px)` }}
          >
            <svg className="w-full h-full text-[#020408] fill-current drop-shadow-[0_-10px_20px_rgba(0,0,0,0.8)]" preserveAspectRatio="none" viewBox="0 0 1000 100">
              {terrainType === 'city' ? (
                <g>
                  <path d="M0,100 L0,85 L10,85 L10,70 L25,70 L25,80 L40,80 L40,50 L55,50 L55,65 L70,65 L70,90 L85,90 L85,40 L105,40 L105,75 L120,75 L120,30 L145,30 L145,85 L160,85 L160,60 L185,60 L185,95 L210,95 L210,45 L240,45 L240,80 L265,80 L265,35 L295,35 L295,75 L320,75 L320,50 L345,50 L345,85 L370,85 L370,40 L400,40 L400,70 L425,70 L425,25 L460,25 L460,80 L480,80 L480,60 L500,60 L500,100 L510,85 L525,85 L525,70 L540,70 L540,80 L555,80 L555,50 L570,50 L570,65 L585,65 L585,90 L600,90 L600,40 L620,40 L620,75 L635,75 L635,30 L660,30 L660,85 L675,85 L675,60 L700,60 L700,95 L725,95 L725,45 L755,45 L755,80 L780,80 L780,35 L810,35 L810,75 L835,75 L835,50 L860,50 L860,85 L885,85 L885,40 L915,40 L915,70 L940,70 L940,25 L975,25 L975,80 L990,80 L990,60 L1000,60 L1000,100 Z" />
                  {/* Subtle City Lights */}
                  <g className="opacity-40">
                    {[15, 45, 125, 220, 300, 410, 520, 640, 760, 890, 950].map((x, i) => (
                      <circle key={i} cx={x} cy={70 + (i % 5) * 4} r="0.5" fill="#fcd34d" />
                    ))}
                  </g>
                </g>
              ) : (
                <path d="M0,100 L0,75 C20,75 40,60 60,65 C80,70 100,85 120,80 C140,75 160,45 180,50 C200,55 220,70 240,65 C260,60 280,35 300,40 C320,45 340,65 360,60 C380,55 400,25 420,30 C440,35 460,55 480,50 C500,45 520,75 540,70 C560,65 580,40 600,45 C620,50 640,65 660,60 C680,55 700,30 720,35 C740,40 760,60 780,55 C800,50 820,75 840,70 C860,65 880,45 900,50 C920,55 940,70 960,65 C980,60 1000,75 1000,75 L1000,100 Z" />
              )}
            </svg>

            {/* Cardinal Markers on Horizon */}
            <div className="absolute top-1/2 w-full flex justify-around text-white/40 font-bold text-lg tracking-widest pointer-events-none">
              <span style={{ left: '0%' }} className="absolute -top-8">UTARA</span>
              <span style={{ left: '25%' }} className="absolute -top-8">TIMUR</span>
              <span style={{ left: '50%' }} className="absolute -top-8">SELATAN</span>
              <span style={{ left: '75%' }} className="absolute -top-8">BARAT</span>
              <span style={{ left: '100%' }} className="absolute -top-8">UTARA</span>
            </div>
          </div>
          {/* Ground Fill with subtle gradient */}
          <div 
            className="absolute bottom-0 w-full bg-gradient-to-b from-[#020408] to-black" 
            style={{ height: `${Math.max(0, 64 - viewAlt * 2.5)}px` }} 
          />
        </div>
      )}


      {/* Viewport Info & Mobile Zoom Controls */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-end justify-between pointer-events-none">
        <div className="flex flex-col gap-1 pointer-events-auto">
          <div className="glass px-3 py-1.5 rounded-full text-[10px] font-mono text-white/70 flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${currentBortle <= 4 ? 'bg-green-400' : currentBortle <= 6 ? 'bg-yellow-400' : 'bg-red-400'}`} />
            Visibilitas Bimasakti: {Math.max(0, Math.round((0.9 - (currentBortle * 0.1)) * 100))}%
          </div>
          <div className="glass px-3 py-1.5 rounded-full text-[10px] font-mono text-white/70">
            AZ: {Math.round(viewAz)}° | ALT: {Math.round(viewAlt)}° | ZOOM: {zoom.toFixed(1)}x
          </div>
        </div>

        {/* Mobile-optimized Zoom Controls (Floating Bottom Right) */}
        <div className="flex sm:hidden flex-row items-center gap-1 glass p-1 rounded-full border border-white/10 pointer-events-auto shadow-2xl">
          <button 
            onClick={() => setZoom(prev => Math.max(0.5, prev - 0.5))}
            className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/5 active:bg-white/10 transition-all text-white/70"
          >
            <Minus size={20} />
          </button>
          <div className="w-px h-6 bg-white/10 mx-1" />
          <button 
            onClick={() => setZoom(1.0)}
            className="px-4 h-12 flex items-center justify-center rounded-full hover:bg-white/5 active:bg-white/10 transition-all text-white/70 text-xs font-bold"
          >
            {zoom.toFixed(1)}x
          </button>
          <div className="w-px h-6 bg-white/10 mx-1" />
          <button 
            onClick={() => setZoom(prev => Math.min(5, prev + 0.5))}
            className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/5 active:bg-white/10 transition-all text-white/70"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      {/* Object Details Side Panel */}
      <AnimatePresence>
        {selectedObject && (
          <motion.div
            key={selectedObject.name}
            initial={{ x: '100%', opacity: 0 }}
            animate={{ 
              x: 0, 
              opacity: 1,
              boxShadow: isGlowing 
                ? `-15px 0 60px 10px ${getGlowColor(selectedObject.color, 0.4)}`
                : `-15px 0 30px -10px rgba(0,0,0,0.5)`,
            }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ 
              type: 'spring', 
              damping: 25, 
              stiffness: 200,
              boxShadow: { duration: 0.8 }
            }}
            onWheel={(e) => e.stopPropagation()}
            className="absolute top-4 right-4 bottom-4 w-[calc(100%-32px)] sm:w-96 glass rounded-3xl z-[130] overflow-hidden flex flex-col border border-white/10 shadow-2xl backdrop-blur-2xl"
          >
            {/* Header with Background Image/Gradient */}
            <div className="relative h-32 shrink-0 overflow-hidden">
              <div 
                className="absolute inset-0 opacity-30 blur-2xl scale-150"
                style={{ background: `radial-gradient(circle at center, ${selectedObject.color}, transparent)` }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0f1a]/80" />
              
              <div className="absolute inset-0 p-6 flex items-end justify-between">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-2xl shadow-2xl border border-white/20 flex items-center justify-center shrink-0 relative overflow-hidden"
                    style={{ backgroundColor: getGlowColor(selectedObject.color, 0.15) }}
                  >
                    <div 
                      className="w-6 h-6 rounded-full"
                      style={{ 
                        backgroundColor: selectedObject.color,
                        boxShadow: `0 0 15px ${selectedObject.color}`
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-white leading-tight">{selectedObject.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest bg-blue-400/10 px-2 py-0.5 rounded">
                        {selectedObject.type}
                      </span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedObject(null)}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-white/70 hover:text-white mb-1"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6 overflow-y-auto flex-1 custom-scrollbar">
              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                  <Info size={12} /> Deskripsi
                </h4>
                <p className="text-white/70 leading-relaxed text-sm">
                  {selectedObject.description}
                </p>
              </div>
              
              {/* Coordinates Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 rounded-2xl p-3 border border-white/5 flex flex-col gap-1">
                  <span className="text-white/30 text-[9px] font-bold uppercase tracking-wider">Azimuth</span>
                  <span className="font-mono text-white text-sm">{Math.round(getAdjustedPosition(selectedObject).az)}°</span>
                </div>
                <div className="bg-white/5 rounded-2xl p-3 border border-white/5 flex flex-col gap-1">
                  <span className="text-white/30 text-[9px] font-bold uppercase tracking-wider">Ketinggian</span>
                  <span className="font-mono text-white text-sm">{Math.round(getAdjustedPosition(selectedObject).alt)}°</span>
                </div>
                <div className="bg-white/5 rounded-2xl p-3 border border-white/5 flex flex-col gap-1">
                  <span className="text-white/30 text-[9px] font-bold uppercase tracking-wider">RA</span>
                  <span className="font-mono text-white text-sm">{selectedObject.ra}</span>
                </div>
                <div className="bg-white/5 rounded-2xl p-3 border border-white/5 flex flex-col gap-1">
                  <span className="text-white/30 text-[9px] font-bold uppercase tracking-wider">DEC</span>
                  <span className="font-mono text-white text-sm">{selectedObject.dec}</span>
                </div>
              </div>

              {/* Fact Card */}
              <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl p-4 border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-40 transition-opacity">
                  <Sparkles size={24} className="text-purple-400" />
                </div>
                <h4 className="text-[10px] font-bold text-purple-300 uppercase tracking-widest mb-2">Fakta Menarik</h4>
                <p className="text-white/90 italic text-sm leading-relaxed">"{selectedObject.fact}"</p>
              </div>

              {/* Stats List */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="flex items-center gap-2">
                      <Sparkles size={14} className="text-amber-400" />
                      <span className="text-[10px] text-white/60 uppercase font-bold">Magnitudo</span>
                    </div>
                    <span className="text-xs font-mono text-white">{selectedObject.magnitude}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="flex items-center gap-2">
                      <Eye size={14} className="text-green-400" />
                      <span className="text-[10px] text-white/60 uppercase font-bold">Visibilitas</span>
                    </div>
                    <span className="text-[10px] font-bold text-white bg-white/10 px-1.5 py-0.5 rounded">{selectedObject.visibility}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <MapIcon size={16} className="text-blue-400" />
                    </div>
                    <span className="text-xs text-white/60">Jarak dari Bumi</span>
                  </div>
                  <span className="text-xs font-mono text-white">{selectedObject.distance}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                      <Sun size={16} className="text-amber-400" />
                    </div>
                    <span className="text-xs text-white/60">Skala Bortle Min.</span>
                  </div>
                  <span className="text-xs font-mono text-white">{selectedObject.minBortle}</span>
                </div>

                {selectedObject.discoveryDate && (
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                        <Telescope size={16} className="text-purple-400" />
                      </div>
                      <span className="text-xs text-white/60">Ditemukan</span>
                    </div>
                    <span className="text-xs font-mono text-white">{selectedObject.discoveryDate}</span>
                  </div>
                )}
              </div>

              {/* Observation Recommendation */}
              <div className={`p-4 rounded-2xl border ${
                currentBortle > selectedObject.minBortle || (weatherData && weatherData.cloudCover > 50)
                  ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                  : 'bg-green-500/10 border-green-500/20 text-green-400'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  {currentBortle > selectedObject.minBortle || (weatherData && weatherData.cloudCover > 50) ? <EyeOff size={16} /> : <Eye size={16} />}
                  <h4 className="text-xs font-bold uppercase tracking-wider">Rekomendasi Pengamatan</h4>
                </div>
                <p className="text-xs leading-relaxed opacity-90">
                  {currentBortle > selectedObject.minBortle 
                    ? `Polusi cahaya di lokasi Anda (Bortle ${currentBortle}) terlalu tinggi. Objek ini membutuhkan langit yang lebih gelap (Bortle ${selectedObject.minBortle} atau kurang).`
                    : weatherData && weatherData.cloudCover > 50
                    ? `Langit saat ini cukup berawan (${weatherData.cloudCover}%). Pengamatan mungkin terganggu oleh awan.`
                    : `Kondisi langit di lokasi Anda ideal! Objek ini dapat diamati dengan jelas menggunakan alat bantu yang sesuai.`}
                </p>
                {weatherData && (
                  <div className="mt-2 pt-2 border-t border-white/5 flex items-center gap-3 text-[10px] opacity-70">
                    <span className="flex items-center gap-1"><Thermometer size={10} /> {weatherData.temp}°C</span>
                    <span className="flex items-center gap-1"><Cloud size={10} /> {weatherData.cloudCover}% Awan</span>
                    <span className="flex items-center gap-1"><Wind size={10} /> {weatherData.windSpeed} km/h</span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Footer Action */}
            <div className="p-4 border-t border-white/10 bg-white/5 flex gap-3">
              <button 
                onClick={() => setSelectedObject(null)}
                className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-sm font-bold text-white/70 border border-white/10"
              >
                Tutup
              </button>
              <button 
                onClick={() => {
                  const { az, alt } = getAdjustedPosition(selectedObject);
                  setViewAz(az);
                  setViewAlt(Math.max(10, Math.min(80, alt)));
                  setZoom(1.8);
                  setIsGlowing(true);
                  setTimeout(() => setIsGlowing(false), 1000);
                }}
                className="flex-[2] py-3 rounded-xl bg-blue-500 hover:bg-blue-400 transition-all text-sm font-bold text-white shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
              >
                <Compass size={16} />
                Fokus Objek
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ToggleItem = ({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex items-center justify-between p-2 rounded-xl transition-all ${active ? 'bg-blue-500/20 text-blue-300' : 'hover:bg-white/5 text-white/60'}`}
  >
    <div className="flex items-center gap-2">
      <Icon size={16} />
      <span className="text-xs font-medium">{label}</span>
    </div>
    <div className={`w-8 h-4 rounded-full relative transition-colors ${active ? 'bg-blue-500' : 'bg-white/10'}`}>
      <motion.div 
        animate={{ x: active ? 16 : 2 }}
        className="absolute top-1 w-2 h-2 rounded-full bg-white"
      />
    </div>
  </button>
);

