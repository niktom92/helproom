import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// 1. Создаем стандартный обработчик языков от next-intl (ВЕРСИЯ БЕЗ ОШИБОК)
const intlMiddleware = createMiddleware(routing);

export async function middleware(request: NextRequest) {
  // 2. ОБРАБОТКА ЯЗЫКОВ (сначала запускаем middleware next-intl)
  // В новых версиях next-intl нужно вызывать его напрямую как функцию
  const intlResponse = intlMiddleware(request);
  if (intlResponse) return intlResponse;

  // 3. ДАЛЬШЕ ВАША ЛОГИКА БЕЗОПАСНОСТИ
  const { pathname } = request.nextUrl;
  
  // Определяем локаль для редиректов (если она понадобится)
  const pathLocale = routing.locales.find((locale: string) => pathname.startsWith(`/${locale}`)) || routing.defaultLocale;

  // Защита API (кроме auth) – проверка JWT
  if (pathname.includes('/api/') && !pathname.includes('/api/auth/')) {
    const token = request.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

    try {
      await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret-change-me'));
    } catch {
      return NextResponse.json({ error: 'invalid_token' }, { status: 401 });
    }
  }

  // Защита dashboard
  if (pathname.includes('/dashboard')) {
    const token = request.cookies.get('auth_token')?.value;
    if (!token) {
      return NextResponse.redirect(new URL(`/${pathLocale}/login`, request.url));
    }
    try {
      await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret-change-me'));
    } catch {
      return NextResponse.redirect(new URL(`/${pathLocale}/login`, request.url));
    }
  }

  return NextResponse.next();
}

// 4. Исключаем системные пути из обработки
export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};