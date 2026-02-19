import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { registerAudioRoutes } from "./replit_integrations/audio/routes";
import { openai } from "./replit_integrations/audio/client"; // Re-use the configured client
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // 1. Setup Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // 2. Setup Audio/Voice Routes (Includes Conversation CRUD)
  registerAudioRoutes(app);

  // 3. Agricultural Routes

  // Weather Proxy
  app.get(api.weather.get.path, async (req, res) => {
    try {
      const { lat, lon, lang } = req.query;
      // Using Open-Meteo API (No key required)
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,is_day,precipitation,rain,showers,snowfall,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
      );
      
      if (!response.ok) throw new Error("Weather API failed");
      
      const data = await response.json();
      
      // Simple mapping of WMO codes to descriptions
      const getWeatherDescription = (code: number) => {
        if (code === 0) return "Clear sky";
        if (code < 3) return "Partly cloudy";
        if (code < 50) return "Foggy";
        if (code < 60) return "Drizzle";
        if (code < 80) return "Rain";
        if (code < 95) return "Thunderstorm";
        return "Unknown";
      };

      const weatherData = {
        location: `Lat: ${lat}, Lon: ${lon}`, // Reverse geocoding would be better but requires key
        temperature: data.current.temperature_2m,
        condition: getWeatherDescription(data.current.weather_code),
        humidity: data.current.relative_humidity_2m,
        windSpeed: data.current.wind_speed_10m,
        icon: data.current.is_day ? "sun" : "moon", // Simplified
        forecast: data.daily.time.slice(0, 5).map((date: string, i: number) => ({
          date,
          maxTemp: data.daily.temperature_2m_max[i],
          minTemp: data.daily.temperature_2m_min[i],
          condition: getWeatherDescription(data.daily.weather_code[i]),
          icon: "sun"
        }))
      };

      res.json(weatherData);
    } catch (error) {
      console.error("Weather Error:", error);
      res.status(500).json({ message: "Failed to fetch weather data" });
    }
  });

  // Crops
  app.get(api.crops.list.path, async (req, res) => {
    const crops = await storage.getCrops();
    res.json(crops);
  });

  app.get(api.crops.get.path, async (req, res) => {
    const crop = await storage.getCrop(Number(req.params.id));
    if (!crop) return res.status(404).json({ message: "Crop not found" });
    res.json(crop);
  });

  // Schemes
  app.get(api.schemes.list.path, async (req, res) => {
    const schemes = await storage.getSchemes();
    res.json(schemes);
  });

  // Soil Analysis (AI Powered)
  app.post(api.soil.analyze.path, async (req, res) => {
    try {
      const { n, p, k, ph, crop, lang } = req.body;
      
      const prompt = `
        Act as an agricultural expert. Analyze the following soil sample:
        Nitrogen: ${n}
        Phosphorus: ${p}
        Potassium: ${k}
        pH Level: ${ph}
        Target Crop: ${crop || "General"}
        Language: ${lang || "English"}

        Provide:
        1. A brief summary of soil health.
        2. Recommendations for fertilizers or amendments.
        3. Suitability for the target crop (if specified) or suggested crops.
        
        Format the response in Markdown.
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [{ role: "user", content: prompt }],
      });

      const advice = response.choices[0].message.content || "Could not generate advice.";

      // Store the test result
      // Note: We need a userId. If authenticated, use it. If not, use 'anonymous'.
      // req.user is populated by passport if authenticated.
      const userId = (req.user as any)?.id || "anonymous";
      
      await storage.createSoilTest({
        userId,
        nitrogen: String(n),
        phosphorus: String(p),
        potassium: String(k),
        phLevel: String(ph),
        cropToGrow: crop,
        aiAdvice: advice,
      });

      res.json({
        advice: advice.slice(0, 100) + "...", // Short summary
        markdown: advice
      });

    } catch (error) {
      console.error("Soil Analysis Error:", error);
      res.status(500).json({ message: "AI Analysis failed" });
    }
  });

  // Seeding
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingCrops = await storage.getCrops();
  if (existingCrops.length === 0) {
    await storage.createCrop({
      name: "Wheat",
      scientificName: "Triticum",
      season: "Rabi",
      description: "Wheat is a major cereal grain grown worldwide.",
      plantingPeriod: "October-December",
      harvestPeriod: "April-May",
      waterRequirement: "Medium",
      temperatureRange: "10-25°C",
      imageUrl: "https://placehold.co/600x400?text=Wheat"
    });
    await storage.createCrop({
      name: "Rice",
      scientificName: "Oryza sativa",
      season: "Kharif",
      description: "Rice is the seed of the grass species Oryza sativa.",
      plantingPeriod: "June-July",
      harvestPeriod: "November-December",
      waterRequirement: "High",
      temperatureRange: "20-35°C",
      imageUrl: "https://placehold.co/600x400?text=Rice"
    });
  }

  const existingSchemes = await storage.getSchemes();
  if (existingSchemes.length === 0) {
    await storage.createScheme({
      title: "PM-KISAN",
      description: "Pradhan Mantri Kisan Samman Nidhi is a central sector scheme.",
      eligibility: "All landholding farmer families",
      benefits: "Rs. 6000 per year in 3 installments",
      category: "Subsidy",
      applicationLink: "https://pmkisan.gov.in"
    });
    await storage.createScheme({
      title: "Pradhan Mantri Fasal Bima Yojana",
      description: "Crop insurance scheme to provide financial support to farmers suffering crop loss.",
      eligibility: "Farmers growing notified crops",
      benefits: "Insurance coverage against natural calamities",
      category: "Insurance",
      applicationLink: "https://pmfby.gov.in"
    });
  }
}
