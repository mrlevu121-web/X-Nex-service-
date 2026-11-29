import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../firebase';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_CITIES,
  DEFAULT_PLATFORM_SETTINGS,
} from '../constants/categories';
import { translations } from '../i18n/translations';
import type {
  AppUser,
  Language,
  NotificationItem,
  PlatformSettings,
} from '../types';

type AppContextValue = {
  firebaseUser: User | null;
  appUser: AppUser | null;
  isAdmin: boolean;
  authLoading: boolean;
  notifications: NotificationItem[];
  platformSettings: PlatformSettings;
  cities: typeof DEFAULT_CITIES;
  categories: typeof DEFAULT_CATEGORIES;
  lang: Language;
  setLang: (value: Language) => void;
  logout: () => Promise<void>;
  t: (key: string) => string;
  showToast: (message: string) => void;
  toast: string;
  city: string;
  setCity: (value: string) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [notifications] = useState<NotificationItem[]>([]);
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(
    DEFAULT_PLATFORM_SETTINGS,
  );
  const [lang, setLang] = useState<Language>('en');
  const [city, setCity] = useState('Delhi');
  const [toast, setToast] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          const snapshot = await getDoc(doc(db, 'users', user.uid));
          setAppUser(
            snapshot.exists()
              ? ({ uid: user.uid, ...snapshot.data() } as AppUser)
              : null,
          );
        } catch {
          setAppUser(null);
        }
      } else {
        setAppUser(null);
      }
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!firebaseUser) return undefined;
    return onSnapshot(doc(db, 'settings', 'platform'), (snapshot) => {
      if (snapshot.exists()) {
        setPlatformSettings({
          ...DEFAULT_PLATFORM_SETTINGS,
          ...snapshot.data(),
        });
      }
    });
  }, [firebaseUser]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2500);
  };

  const value: AppContextValue = {
    firebaseUser,
    appUser,
    isAdmin: appUser?.role === 'admin',
    authLoading,
    notifications,
    platformSettings,
    cities: DEFAULT_CITIES,
    categories: DEFAULT_CATEGORIES,
    lang,
    setLang,
    logout: () => signOut(auth),
    t: (key) => translations[lang][key as keyof (typeof translations)['en']] ?? key,
    showToast,
    toast,
    city,
    setCity,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      {toast && (
        <div className="fixed bottom-20 bg-navy-800 text-white p-3">{toast}</div>
      )}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
};
