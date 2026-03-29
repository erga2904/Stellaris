export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  cloudCover: number;
  visibility: number;
}

export const fetchWeather = async (lat: number, lng: number): Promise<WeatherData> => {
  try {
    // Using wttr.in for a keyless weather API
    const response = await fetch(`https://wttr.in/${lat},${lng}?format=j1`);
    if (!response.ok) throw new Error('Weather fetch failed');
    
    const data = await response.json();
    const current = data.current_condition[0];
    
    return {
      temp: parseInt(current.temp_C),
      condition: current.weatherDesc[0].value,
      humidity: parseInt(current.humidity),
      windSpeed: parseInt(current.windspeedKmph),
      cloudCover: parseInt(current.cloudcover),
      visibility: parseInt(current.visibility),
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    // Fallback mock data
    return {
      temp: 25,
      condition: 'Cerah',
      humidity: 60,
      windSpeed: 10,
      cloudCover: 10,
      visibility: 10,
    };
  }
};
