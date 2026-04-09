import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // BYPASS ALL CHECKS FOR NOW AS REQUESTED
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/checkout/success', '/checkout/onboarding'],
};
