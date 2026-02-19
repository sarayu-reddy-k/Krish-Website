import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "hi" | "te" | "ta" | "mr" | "kn" | "ml" | "fr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Simple translation dictionary for static UI elements
// In a real app, this would be loaded from JSON files
const translations: Record<string, Record<string, string>> = {
  en: {
    "app.title": "KrishiSahay",
    "nav.home": "Home",
    "nav.weather": "Weather",
    "nav.crops": "Crops",
    "nav.schemes": "Schemes",
    "nav.soil": "Soil Health",
    "voice.listening": "Listening...",
    "voice.tapToSpeak": "Tap to Speak",
    "weather.today": "Today's Weather",
    "weather.wind": "Wind",
    "weather.humidity": "Humidity",
    "crops.seasonal": "Seasonal Crops",
    "schemes.gov": "Government Schemes",
    "soil.analyze": "Analyze Soil",
    "common.loading": "Loading...",
    "auth.login": "Login to Access",
  },
  hi: {
    "app.title": "कृषि सहाय",
    "nav.home": "घर",
    "nav.weather": "मौसम",
    "nav.crops": "फसलें",
    "nav.schemes": "योजनाएं",
    "nav.soil": "मृदा स्वास्थ्य",
    "voice.listening": "सुन रहा है...",
    "voice.tapToSpeak": "बोलने के लिए टैप करें",
    "weather.today": "आज का मौसम",
    "weather.wind": "हवा",
    "weather.humidity": "नमी",
    "crops.seasonal": "मौसमी फसलें",
    "schemes.gov": "सरकारी योजनाएं",
    "soil.analyze": "मृदा विश्लेषण",
    "common.loading": "लोड हो रहा है...",
    "auth.login": "लॉग इन करें",
  },
  // Add other languages as needed, defaulting to English for now
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key: string) => {
    return translations[language]?.[key] || translations["en"]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
