export const getMoonPhase = (date: Date = new Date()) => {
  const lp = 2551443; 
  const now = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 20, 35, 0);
  const new_moon = new Date(1970, 0, 7, 20, 35, 0);
  const phase = ((now.getTime() - new_moon.getTime()) / 1000) % lp;
  return Math.floor(phase / (24 * 3600)) + 1;
};

export const getPhaseName = (day: number) => {
  if (day < 1.84) return 'Bulan Baru';
  if (day < 5.53) return 'Bulan Sabit Awal';
  if (day < 9.22) return 'Kuartal Pertama';
  if (day < 12.91) return 'Bulan Cembung Awal';
  if (day < 16.61) return 'Bulan Purnama';
  if (day < 20.30) return 'Bulan Cembung Akhir';
  if (day < 23.99) return 'Kuartal Terakhir';
  if (day < 27.68) return 'Bulan Sabit Akhir';
  return 'Bulan Baru';
};

export const getMoonDistance = (date: Date = new Date()) => {
  // Average distance in km
  const avgDist = 384400;
  // Amplitude of variation in km
  const ampDist = 20900;
  // Anomalistic month in days
  const anomalisticMonth = 27.55455;
  // Reference perigee: 2024-01-01T15:28:00Z
  const refPerigee = new Date('2024-01-01T15:28:00Z').getTime();
  const now = date.getTime();
  
  const daysSincePerigee = (now - refPerigee) / (24 * 3600 * 1000);
  const phase = (daysSincePerigee % anomalisticMonth) / anomalisticMonth;
  const angle = phase * 2 * Math.PI;
  
  // d = avg - amp * cos(angle)
  return Math.round(avgDist - ampDist * Math.cos(angle));
};
