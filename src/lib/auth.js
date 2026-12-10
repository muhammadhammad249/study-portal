import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const secretKey = new TextEncoder().encode(
  process.env.JWT_SECRET || 'student-portal-local-fallback-secret'
);
export const COOKIE_NAME = 'portal_auth_token';

export const DEFAULT_STUDENT_USER = {
  userId: '000000000000000000000001',
  fullName: 'Student',
  email: 'student@studentcloud.uk',
  phone: '+44 7700 900123',
  role: 'STUDENT',
};

export async function signToken(payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secretKey);
}

export async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, secretKey);
    return payload;
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return DEFAULT_STUDENT_USER;
  const user = await verifyToken(token);
  return user || DEFAULT_STUDENT_USER;
}