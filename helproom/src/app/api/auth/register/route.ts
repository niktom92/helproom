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
  ru: { missingFields: 'Заполните все поля', userExists: 'Пользователь уже существует', weakPassword: 'Пароль слишком короткий (мин. 6 символов)', mismatch: 'Пароли не совпадают' },
  en: { missingFields: 'Please fill in all fields', userExists: 'User already exists', weakPassword: 'Password is too short (min 6 chars)', mismatch: 'Passwords do not match' },
  es: { missingFields: 'Complete todos los campos', userExists: 'El usuario ya existe', weakPassword: 'La contraseña es demasiado corta (mín. 6 caracteres)', mismatch: 'Las contraseñas no coinciden' },
  pt: { missingFields: 'Preencha todos os campos', userExists: 'Usuário já existe', weakPassword: 'Senha muito curta (mín. 6 caracteres)', mismatch: 'As senhas não coincidem' },
};

export async function POST(request: Request) {
  const { pathname } = new URL(request.url);
  // Извлекаем локаль из пути: /[locale]/api/auth/register
  const localeMatch = pathname.match(/^\/(ru|en|es|pt)\//);
  const locale = localeMatch ? localeMatch[1] : defaultLocale;
  const t = errorMessages[locale];

  const body = await request.json();
  const { login, password, confirmPassword } = body;

  if (!login || !password) {
    return NextResponse.json({ error: t.missingFields }, { status: 400 });
  }
  if (password.length < 6) {
    return NextResponse.json({ error: t.weakPassword }, { status: 400 });
  }
  if (password !== confirmPassword) {
    return NextResponse.json({ error: t.mismatch }, { status: 400 });
  }

  const hash = await bcrypt.hash(password, 10);

  const { data: existing, error: existingError } = await supabaseAdmin
    .from('psychologists')
    .select('login')
    .eq('login', login)
    .maybeSingle();

  if (existing) {
    return NextResponse.json({ error: t.userExists }, { status: 409 });
  }

  const { error: insertError } = await supabaseAdmin.from('psychologists').insert({
    login,
    password_hash: hash,
    subscription_type: 'none',
    sessions_used: 0,
    max_sessions: 1,
  });

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  const token = sign({ login }, process.env.JWT_SECRET!, { expiresIn: '7d' });

  const response = NextResponse.json({ ok: true }, { status: 201 });
  response.cookies.set('auth_token', token, { httpOnly: true, path: '/' });
  return response;
}
