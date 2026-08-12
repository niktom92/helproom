import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(request: Request) {
  const token = request.headers.get('cookie')?.split('auth_token=')[1]?.split(';')[0];
  if (!token) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET!));
    const login = payload.login as string;

    const { data: user, error } = await supabaseAdmin
      .from('psychologists')
      .select('*')
      .eq('login', login)
      .single();

    if (error || !user) return NextResponse.json({ error: 'not_found' }, { status: 401 });

    const { password_hash, ...safeUser } = user;
    return NextResponse.json(safeUser);
  } catch {
    return NextResponse.json({ error: 'invalid_token' }, { status: 401 });
  }
}
