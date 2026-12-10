import { NextResponse } from 'next/server';
import { verifyToken, COOKIE_NAME } from './lib/auth';

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const user = token ? await verifyToken(token) : null;

  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register');
  const isStudentRoute =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/demo-form') ||
    pathname.startsWith('/session');
  const isAdminRoute = pathname.startsWith('/admin');

  // 1. Agar user logged in hai aur login/register page kholta hai
  if (isAuthPage && user) {
    const target = user.role === 'ADMIN' ? '/admin' : '/dashboard';
    return NextResponse.redirect(new URL(target, request.url));
  }

  // 2. Agar user logged in nahi hai aur protected route access kare
  if ((isStudentRoute || isAdminRoute) && !user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 3. Role-based access control
  if (isAdminRoute && user?.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (isStudentRoute && user?.role === 'ADMIN') {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/login', '/register', '/dashboard/:path*', '/demo-form/:path*', '/session/:path*', '/admin/:path*'],
};