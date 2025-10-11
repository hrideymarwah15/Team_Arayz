import { createContext, useContext, useState } from "react";

type Language = "en" | "hi" | "ta" | "bn";

type Translations = {
  [key in Language]: {
    [key: string]: string;
  };
};

const translations: Translations = {
  en: {
    hero_title: "Build Your Career",
    hero_subtitle: "Connect with opportunities, learn new skills, grow your future",
    get_started: "Get Started",
    browse_jobs: "Browse Jobs",
  },
  hi: {
    hero_title: "अपना करियर बनाएं",
    hero_subtitle: "अवसरों से जुड़ें, नए कौशल सीखें, अपना भविष्य बढ़ाएं",
    get_started: "शुरू करें",
    browse_jobs: "नौकरियां देखें",
  },
  ta: {
    hero_title: "உங்கள் தொழிலை உருவாக்குங்கள்",
    hero_subtitle: "வாய்ப்புகளுடன் இணைக்கவும், புதிய திறன்களை கற்றுக்கொள்ளுங்கள்",
    get_started: "தொடங்கு",
    browse_jobs: "வேலைகளை உலாவவும்",
  },
  bn: {
    hero_title: "আপনার ক্যারিয়ার তৈরি করুন",
    hero_subtitle: "সুযোগের সাথে সংযুক্ত হন, নতুন দক্ষতা শিখুন",
    get_started: "শুরু করুন",
    browse_jobs: "চাকরি ব্রাউজ করুন",
  },
};

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
