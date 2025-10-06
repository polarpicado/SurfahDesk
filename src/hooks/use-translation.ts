import { useAppContext } from "@/context/app-context";
import en from "@/locales/en.json";
import es from "@/locales/es.json";

const translations = {
  en,
  es,
};

export const useTranslation = () => {
  const { locale, setLocale } = useAppContext();

  const t = (key: string) => {
    const localeTranslations = translations[locale as keyof typeof translations] || translations.en;
    return (localeTranslations as any)[key] || key;
  };

  return { t, setLocale, locale };
};
