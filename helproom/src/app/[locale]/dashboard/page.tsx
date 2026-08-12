'use client';
import { useAuth } from '@/hooks/useAuth';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const t = useTranslations('common');
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => setIsClient(true), []);

  if (!isClient) return null;
  if (!user) return <p className="text-center py-10">{t('loading')}</p>;

  const handleLogout = async () => {
    await logout();
    router.push(`/${user.locale || 'ru'}/login`);
  };

  return (
    <div className="container max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-serif mb-4">
        {t('dashboardTitle')} 👋
      </h1>
      <p className="text-lg text-muted mb-8">
        {t('welcome')}, {user.login}!
      </p>
      <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
        <p className="mb-2 text-muted">{t('subscriptionType')}: {user.subscription_type}</p>
        <p className="mb-2 text-muted">{t('sessionsUsed')}: {user.sessions_used} / {user.max_sessions}</p>
        <p className="text-muted">{t('subscriptionEnd')}: {user.subscription_end_date ? new Date(user.subscription_end_date).toLocaleDateString() : '—'}</p>
      </div>
      <Button className="mt-6" onClick={handleLogout}>{t('logout')}</Button>
    </div>
  );
}
