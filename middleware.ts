import { NextRequest, NextResponse } from 'next/server';
import { rateLimit } from '@/lib/rate-limit';

/**
 * Rate Limiting Middleware
 * Limits requests per IP/user to prevent abuse
 */

const limiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500, // Max 500 users per minute
});

export async function middleware(req: NextRequest) {
  const ip = req.ip ?? req.headers.get('x-forwarded-for') ?? 'unknown';
  
  try {
    await limiter.check(ip, 10); // 10 requests per minute per IP
    return NextResponse.next();
  } catch {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Please try again later.' },
      { status: 429 }
    );
  }
}

export const config = {
  matcher: [
    '/api/crew/:path*',
    '/api/stripe/:path*',
    '/api/limits/:path*',
  ],
};
