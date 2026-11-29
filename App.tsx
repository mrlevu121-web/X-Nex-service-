import React, { useEffect, useState } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { SplashScreen } from './components/SplashScreen';
import { AuthPage } from './pages/AuthPage';
import { Navbar } from './components/Navbar';
import { BottomNav, type NavTab } from './components/BottomNav';
import { CustomerHome } from './pages/customer/CustomerHome';
import { PostRequestPage } from './pages/customer/PostRequestPage';
import { CustomerBookingsPage } from './pages/customer/CustomerBookingsPage';
import { ProviderDashboard } from './pages/provider/ProviderDashboard';
import { ProviderSubscriptionPage } from './pages/provider/ProviderSubscriptionPage';
import { ProviderVerificationPage } from './pages/provider/ProviderVerificationPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProfileSettingsPage } from './pages/shared/ProfileSettingsPage';

const AppShell: React.FC = () => {
  const { firebaseUser, appUser, authLoading } = useApp();
  const [showSplash, setShowSplash] = useState(true);
  const [tab, setTab] = useState<NavTab>('home');

  useEffect(() => {
    const timeout = window.setTimeout(() => setShowSplash(false), 700);
    return () => window.clearTimeout(timeout);
  }, []);

  if (showSplash || authLoading) return <SplashScreen />;
  if (!firebaseUser || !appUser) return <AuthPage />;

  let page: React.ReactNode;
  if (appUser.role === 'admin') {
    page = <AdminDashboard />;
  } else if (appUser.role === 'provider') {
    if (tab === 'provider_sub') page = <ProviderSubscriptionPage />;
    else if (tab === 'provider_verify') page = <ProviderVerificationPage />;
    else if (tab === 'profile') page = <ProfileSettingsPage />;
    else page = <ProviderDashboard onGoSubscribe={() => setTab('provider_sub')} onOpenChat={() => undefined} />;
  } else if (tab === 'post_job') {
    page = <PostRequestPage onSuccess={() => setTab('bookings')} />;
  } else if (tab === 'bookings') {
    page = <CustomerBookingsPage onOpenChat={() => undefined} />;
  } else if (tab === 'profile') {
    page = <ProfileSettingsPage />;
  } else {
    page = <CustomerHome onPostJob={() => setTab('post_job')} onSelectProvider={() => undefined} />;
  }

  return (
    <div>
      <Navbar onOpenNotifications={() => undefined} />
      <main>{page}</main>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
