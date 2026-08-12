import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('common');
  return (
    <footer className="border-t border-border py-6 text-center text-sm text-muted">
      © {new Date().getFullYear()} HelpRoom — {t('footerText')}
    </footer>
  );
}
