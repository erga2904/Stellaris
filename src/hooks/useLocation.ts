import { useState, useEffect } from 'react';

export interface LocationData {
  lat: number;
  lng: number;
}

export function useLocation() {
  const [location, setLocation] = useState<LocationData | null>(() => {
    const saved = localStorage.getItem('stellaris_location');
    return saved ? JSON.parse(saved) : null;
  });
  const [locationName, setLocationName] = useState<string>(() => {
    return localStorage.getItem('stellaris_locationName') || 'Mendeteksi lokasi...';
  });
  const [terrainType, setTerrainType] = useState<'city' | 'mountains'>(() => {
    return (localStorage.getItem('stellaris_terrainType') as 'city' | 'mountains') || 'city';
  });
  const [currentBortle, setCurrentBortle] = useState<number>(() => {
    const saved = localStorage.getItem('stellaris_currentBortle');
    return saved ? parseInt(saved) : 8;
  });

  const fetchLocationDetails = async (lat: number, lng: number) => {
    const newLoc = { lat, lng };
    setLocation(newLoc);
    localStorage.setItem('stellaris_location', JSON.stringify(newLoc));
    
    setLocationName('Mendeteksi lokasi...');
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
      const data = await response.json();
      
      if (data && data.address) {
        const addr = data.address;
        const isUrban = !!(addr.city || addr.town || addr.suburb || addr.commercial || addr.residential || addr.city_district);
        
        const newTerrain = isUrban ? 'city' : 'mountains';
        setTerrainType(newTerrain);
        localStorage.setItem('stellaris_terrainType', newTerrain);
        
        // Estimate Bortle scale based on location type
        let newBortle = 3;
        if (addr.city) newBortle = 8;
        else if (addr.town || addr.suburb) newBortle = 6;
        else if (addr.village) newBortle = 4;
        
        setCurrentBortle(newBortle);
        localStorage.setItem('stellaris_currentBortle', newBortle.toString());
        
        const name = addr.city || addr.town || addr.village || addr.county || addr.state || 'Lokasi Anda';
        setLocationName(name);
        localStorage.setItem('stellaris_locationName', name);
      } else {
        const fallbackName = `${lat.toFixed(2)}°, ${lng.toFixed(2)}°`;
        setLocationName(fallbackName);
        localStorage.setItem('stellaris_locationName', fallbackName);
      }
    } catch (error) {
      console.error("Error fetching location name", error);
      const fallbackName = `${lat.toFixed(2)}°, ${lng.toFixed(2)}°`;
      setLocationName(fallbackName);
      localStorage.setItem('stellaris_locationName', fallbackName);
    }
  };

  useEffect(() => {
    if (location) return; // Don't auto-detect if we already have a saved location

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchLocationDetails(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error("Error getting location", error);
          setLocationName('Lokasi default (Jakarta)');
          setLocation({ lat: -6.2, lng: 106.8 });
          setTerrainType('city');
          setCurrentBortle(8);
        }
      );
    } else {
      setLocationName('Lokasi default (Jakarta)');
      setLocation({ lat: -6.2, lng: 106.8 });
      setTerrainType('city');
      setCurrentBortle(8);
    }
  }, []);

  const changeLocation = (lat: number, lng: number) => {
    fetchLocationDetails(lat, lng);
  };

  return { location, locationName, terrainType, currentBortle, changeLocation };
}
