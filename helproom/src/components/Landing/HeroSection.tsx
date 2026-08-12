'use client';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const t = useTranslations('');
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'ru';

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/30 to-transparent" />
      <div className="container relative mx-auto px-4 py-24 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-serif mb-6 max-w-3xl mx-auto">
          {t('heroTitle')}
        </h1>
        <p className="text-lg md:text-xl text-muted mb-10 max-w-2xl mx-auto">
          {t('heroSubtitle')}
        </p>
        <Link href={`/${locale}/register`}>
          <Button size="lg">{t('startButton')}</Button>
        </Link>
      </div>
    </section>
  );
}