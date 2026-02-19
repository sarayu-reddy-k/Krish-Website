import { useState } from "react";
import { useCrops } from "@/hooks/use-crops";
import { useLanguage } from "@/context/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sprout, Droplets, Thermometer, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function Crops() {
  const { language, t } = useLanguage();
  const [season, setSeason] = useState<string>("Kharif");
  
  const { data: crops, isLoading } = useCrops(season, language);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-primary">{t("nav.crops")}</h1>
          <p className="text-muted-foreground">Find the best crops for your season</p>
        </div>
        
        <Tabs value={season} onValueChange={setSeason} className="w-full md:w-auto">
          <TabsList className="bg-secondary/50 p-1 rounded-xl h-12 w-full md:w-auto">
            <TabsTrigger value="Kharif" className="rounded-lg h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Kharif</TabsTrigger>
            <TabsTrigger value="Rabi" className="rounded-lg h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Rabi</TabsTrigger>
            <TabsTrigger value="Zaid" className="rounded-lg h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Zaid</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-80 rounded-2xl bg-gray-100 animate-pulse" />
          ))}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {crops?.map((crop) => (
            <Card key={crop.id} className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-2xl">
              <div className="h-48 overflow-hidden relative bg-gray-100">
                {/* Fallback image if no URL provided */}
                <img 
                  src={crop.imageUrl || `https://placehold.co/600x400/e2e8f0/1e293b?text=${encodeURIComponent(crop.name)}`} 
                  alt={crop.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
                  {crop.season}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{crop.name}</CardTitle>
                <CardDescription className="text-sm line-clamp-2">{crop.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Droplets className="h-4 w-4 text-blue-500" />
                    <span>{crop.waterRequirement} Water</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Thermometer className="h-4 w-4 text-orange-500" />
                    <span>{crop.temperatureRange}</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-border mt-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>Plant: {crop.plantingPeriod}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      )}
      
      {!isLoading && crops?.length === 0 && (
        <div className="text-center py-20 bg-secondary/20 rounded-3xl border border-dashed border-secondary">
          <Sprout className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground">No crops found for this season</h3>
          <p className="text-muted-foreground">Try selecting a different season above.</p>
        </div>
      )}
    </div>
  );
}
