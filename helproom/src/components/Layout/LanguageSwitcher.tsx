'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';

const languages = [
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
  { code: 'es-LA', label: 'Español' },
  { code: 'pt-BR', label: 'Português' },
];

export function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  const currentLocale = params.locale as string || 'ru';

  const switchLocale = (locale: string) => {
    if (locale === currentLocale) return;

    // 1. Формируем новый путь
    const segments = pathname.split('/');
    segments[1] = locale;
    const newPath = segments.join('/');

    // 2. Записываем куку вручную (это обязательно для next-intl)
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000`;

    // 3. Делаем переход на новую страницу
    router.push(newPath);

    // 4. САМОЕ ГЛАВНОЕ: Принудительно обновляем компоненты на странице, не дожидаясь F5
    router.refresh(); 
  };

  return (
    <div className="flex items-center gap-1">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => switchLocale(lang.code)}
          className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
            currentLocale === lang.code 
              ? 'bg-primary text-primary-foreground shadow-sm' 
              : 'hover:bg-accent hover:text-accent-foreground'
          }`}
        >
          {lang.code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}