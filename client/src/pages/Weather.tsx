import { useState, useEffect } from "react";
import { useWeather } from "@/hooks/use-weather";
import { useLanguage } from "@/context/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Calendar, Wind, Droplets, ThermometerSun } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function Weather() {
  const { language } = useLanguage();
  const [coords, setCoords] = useState<{lat: number, lon: number} | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      (err) => setError("Please enable location access to see weather data")
    );
  }, []);

  const { data: weather, isLoading, isError } = useWeather(coords?.lat, coords?.lon, language);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-center p-4">
        <MapPin className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-xl font-bold text-foreground">Location Access Required</h2>
        <p className="text-muted-foreground mt-2">{error}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 rounded-2xl bg-gray-100 animate-pulse" />
        ))}
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2 text-primary">
        <MapPin className="h-6 w-6" />
        <h1 className="text-2xl font-bold">{weather.location}</h1>
      </div>

      {/* Main Weather Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-white shadow-xl overflow-hidden border border-border"
      >
        <div className="grid md:grid-cols-2">
          <div className="p-8 bg-gradient-to-br from-blue-500 to-blue-600 text-white flex flex-col justify-between">
            <div>
              <p className="text-blue-100 font-medium text-lg mb-2">
                {format(new Date(), "EEEE, d MMMM")}
              </p>
              <div className="flex items-center gap-4">
                <span className="text-7xl font-bold tracking-tighter">
                  {Math.round(weather.temperature)}°
                </span>
                <div className="flex flex-col">
                  <img src={weather.icon} alt={weather.condition} className="h-16 w-16" />
                  <span className="text-xl font-medium">{weather.condition}</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-1 text-blue-100">
                  <Wind className="h-5 w-5" />
                  <span className="text-sm">Wind</span>
                </div>
                <p className="text-2xl font-bold">{weather.windSpeed} <span className="text-sm font-normal">km/h</span></p>
              </div>
              <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-1 text-blue-100">
                  <Droplets className="h-5 w-5" />
                  <span className="text-sm">Humidity</span>
                </div>
                <p className="text-2xl font-bold">{weather.humidity} <span className="text-sm font-normal">%</span></p>
              </div>
            </div>
          </div>

          <div className="p-8 bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              5-Day Forecast
            </h3>
            <div className="space-y-4">
              {weather.forecast.map((day, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <p className="w-24 font-medium text-gray-700">{day.date}</p>
                  <div className="flex items-center gap-3">
                    <img src={day.icon} alt={day.condition} className="h-8 w-8" />
                    <span className="text-sm text-gray-500 w-24 truncate hidden sm:block">
                      {day.condition}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-sm">
                    <span className="font-bold text-gray-900">{Math.round(day.maxTemp)}°</span>
                    <span className="text-gray-400">{Math.round(day.minTemp)}°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
