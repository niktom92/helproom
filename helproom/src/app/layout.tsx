import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { GeistSans } from 'geist/font/sans'; 
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import './globals.css';
import { cn } from "@/lib/utils";
import { routing } from '@/i18n/routing'; // Импортируем список языков оттуда

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'HelpRoom',
  description: 'Платформа для психологов',
};

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // Если язык не поддерживается, используем русский по умолчанию
  const validLocale = routing.locales.includes(locale as any) ? locale : routing.defaultLocale;

  const messages = await getMessages();

  return (
    <html lang={validLocale} className={cn(inter.variable, playfair.variable, "font-sans")}>
      <body className={cn("min-h-screen font-sans", GeistSans.variable)}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}