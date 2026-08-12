import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  // Список поддерживаемых языков
  locales: ['ru', 'en', 'es-LA', 'pt-BR'],
  defaultLocale: 'ru',
  // ВАЖНО: Эта настройка позволяет next-intl переключать язык без полной перезагрузки страницы
  localePrefix: 'always' 
});

export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);