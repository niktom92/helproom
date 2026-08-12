'use client';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/button';

export function Header() {
  const t = useTranslations('common');
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'ru';

  const isAuthPage = pathname.includes('/login') || pathname.includes('/register');
  const isDashboard = pathname.includes('/dashboard');

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href={`/${locale}`} className="text-2xl font-serif">
          HelpRoom
        </Link>
        <nav className="flex items-center gap-4">
          <LanguageSwitcher />
          {!isDashboard && (
            <>
              {!isAuthPage && (
                <>
                  <Link href={`/${locale}/login`}>
                    <Button variant="ghost">{t('login')}</Button>
                  </Link>
                  <Link href={`/${locale}/register`}>
                    <Button>{t('register')}</Button>
                  </Link>
                </>
              )}
              {isAuthPage && (
                <Link href={`/${locale}`}>
                  <Button variant="ghost">{t('backHome')}</Button>
                </Link>
              )}
            </>
          )}
          {isDashboard && (
            <Link href={`/${locale}`}>
              <Button variant="ghost">{t('backHome')}</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
