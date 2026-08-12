// Вспомогательные функции для аутентификации (используются на клиенте)
import { jwtVerify } from 'jose';

export async function verifyToken(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, new TextEncoder().encode(process.env.NEXT_PUBLIC_JWT_SECRET || 'fallback-secret'));
    return true;
  } catch {
    return false;
  }
}
