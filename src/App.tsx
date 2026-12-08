import { useState, useEffect } from 'react';
import { LandingPage } from '@/pages/LandingPage';
import { KitchenSink } from '@/pages/KitchenSink';
import { defaultLocale, isLocale, locales, type Locale } from '@/data/landing';

const LOCALE_STORAGE_KEY = 'umaigra-locale';

function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved && isLocale(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return defaultLocale;
  });

  const [currentRoute, setCurrentRoute] = useState<'landing' | 'kitchen-sink'>(() => {
    const hash = window.location.hash;
    const pathname = window.location.pathname;
    if (hash === '#kitchen-sink' || pathname === '/kitchen-sink') {
      return 'kitchen-sink';
    }
    return 'landing';
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale]);

  useEffect(() => {
    const handleLocationChange = () => {
      const hash = window.location.hash;
      const pathname = window.location.pathname;
      if (hash === '#kitchen-sink' || pathname === '/kitchen-sink') {
        setCurrentRoute('kitchen-sink');
      } else {
        setCurrentRoute('landing');
      }
    };

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);

    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  return currentRoute === 'kitchen-sink' ? (
    <KitchenSink />
  ) : (
    <LandingPage content={locales[locale]} onLocaleChange={setLocale} />
  );
}

export default App;
