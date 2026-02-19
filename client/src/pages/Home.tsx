import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/context/LanguageContext";
import { Link } from "wouter";
import { 
  CloudSun, 
  Sprout, 
  BookOpen, 
  FlaskConical, 
  ArrowRight,
  Sun,
  Droplets,
  Wind
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWeather } from "@/hooks/use-weather";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import landingHero from "@assets/landing-hero.jpg"; // Placeholder logic

export default function Home() {
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const [coords, setCoords] = useState<{lat: number, lon: number} | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
        (err) => console.error(err)
      );
    }
  }, []);

  const { data: weather, isLoading: weatherLoading } = useWeather(coords?.lat, coords?.lon, language);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Welcome Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-2"
      >
        <h1 className="text-3xl md:text-4xl font-display font-bold text-primary">
          Namaste, {user?.firstName || "Farmer"}! 🌾
        </h1>
        <p className="text-muted-foreground text-lg">
          Here's your farm summary for today.
        </p>
      </motion.div>

      {/* Weather Summary Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-xl"
      >
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="p-8 relative z-10">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-blue-100 font-medium mb-1">{t("weather.today")}</p>
              <h2 className="text-4xl font-bold mb-2">
                {weatherLoading ? "..." : weather ? `${Math.round(weather.temperature)}°C` : "--"}
              </h2>
              <p className="text-lg opacity-90">
                {weather?.condition || "Loading location..."}
              </p>
              {weather?.location && (
                <p className="text-sm mt-1 text-blue-200 flex items-center gap-1">
                  <span className="inline-block w-2 h-2 rounded-full bg-green-400" />
                  {weather.location}
                </p>
              )}
            </div>
            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
               {weather ? (
                 <img src={weather.icon} alt="Weather" className="h-16 w-16" />
               ) : (
                 <Sun className="h-16 w-16 text-yellow-300 animate-spin-slow" />
               )}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl">
              <Wind className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-xs text-blue-200">{t("weather.wind")}</p>
                <p className="font-semibold">{weather?.windSpeed || 0} km/h</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl">
              <Droplets className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-xs text-blue-200">{t("weather.humidity")}</p>
                <p className="font-semibold">{weather?.humidity || 0}%</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {/* Crops Card */}
        <motion.div variants={item}>
          <Link href="/crops">
            <div className="group bg-card hover:bg-green-50 rounded-2xl p-6 shadow-md hover:shadow-xl border border-border transition-all duration-300 cursor-pointer h-full flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                  <Sprout className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{t("nav.crops")}</h3>
                <p className="text-muted-foreground text-sm">
                  Seasonal planting advice, pest control, and harvesting tips for better yields.
                </p>
              </div>
              <div className="mt-6 flex items-center text-primary font-semibold text-sm">
                Explore <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Schemes Card */}
        <motion.div variants={item}>
          <Link href="/schemes">
            <div className="group bg-card hover:bg-orange-50 rounded-2xl p-6 shadow-md hover:shadow-xl border border-border transition-all duration-300 cursor-pointer h-full flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center mb-4 text-orange-600 group-hover:scale-110 transition-transform">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{t("nav.schemes")}</h3>
                <p className="text-muted-foreground text-sm">
                  Find government subsidies, insurance plans, and loans you are eligible for.
                </p>
              </div>
              <div className="mt-6 flex items-center text-orange-600 font-semibold text-sm">
                View Schemes <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Soil Health Card */}
        <motion.div variants={item}>
          <Link href="/soil-health">
            <div className="group bg-card hover:bg-amber-50 rounded-2xl p-6 shadow-md hover:shadow-xl border border-border transition-all duration-300 cursor-pointer h-full flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-xl bg-amber-100 flex items-center justify-center mb-4 text-amber-800 group-hover:scale-110 transition-transform">
                  <FlaskConical className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{t("nav.soil")}</h3>
                <p className="text-muted-foreground text-sm">
                  Get instant AI analysis of your NPK values and receive fertilizer recommendations.
                </p>
              </div>
              <div className="mt-6 flex items-center text-amber-800 font-semibold text-sm">
                Analyze Now <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </motion.div>
      </motion.div>
      
      {/* Decorative Image (Optional, shows premium feel) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="rounded-2xl overflow-hidden shadow-lg h-48 md:h-64 relative"
      >
        <div className="absolute inset-0 bg-black/40 z-10 flex flex-col items-center justify-center text-center p-6">
          <h3 className="text-white font-display font-bold text-2xl md:text-3xl mb-2">
            Ask the AI Assistant Anything
          </h3>
          <p className="text-white/90 max-w-lg mx-auto mb-6">
            Simply tap the microphone button below to ask questions in your local language.
          </p>
        </div>
        {/* Farm landscape with sun */}
        <img 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80" 
          alt="Farm landscape" 
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}
