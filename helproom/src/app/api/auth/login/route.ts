import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { createClient } from '@supabase/supabase-js';
import { sign } from 'jsonwebtoken';
import { defaultLocale } from '@/i18n';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const errorMessages: Record<string, Record<string, string>> = {
  ru: { invalid: 'Неверный логин или пароль' },
  en: { invalid: 'Invalid login or password' },
  es: { invalid: 'Usuario o contraseña inválidos' },
  pt: { invalid: 'Login ou senha inválidos' },
};

export async function POST(request: Request) {
  const { pathname } = new URL(request.url);
  const localeMatch = pathname.match(/^\/(ru|en|es|pt)\//);
  const locale = localeMatch ? localeMatch[1] : defaultLocale;
  const t = errorMessages[locale];

  const { login, password } = await request.json();

  if (!login || !password) {
    return NextResponse.json({ error: t.invalid }, { status: 400 });
  }

  const { data: user, error } = await supabaseAdmin
    .from('psychologists')
    .select('*')
    .eq('login', login)
    .single();

  if (error || !user) {
    return NextResponse.json({ error: t.invalid }, { status: 401 });
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    return NextResponse.json({ error: t.invalid }, { status: 401 });
  }

  const token = sign({ login }, process.env.JWT_SECRET!, { expiresIn: '7d' });

  const response = NextResponse.json({ ok: true });
  response.cookies.set('auth_token', token, { httpOnly: true, path: '/' });
  return response;
}
