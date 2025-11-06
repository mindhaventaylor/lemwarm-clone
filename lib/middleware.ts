import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, JWTPayload } from './auth';

export interface AuthenticatedRequest extends NextRequest {
  user?: JWTPayload;
}

export function withAuth(
  handler: (req: AuthenticatedRequest) => Promise<NextResponse>
) {
  return async (req: AuthenticatedRequest) => {
    try {
      const token = req.cookies.get('auth-token')?.value;

      if (!token) {
        return NextResponse.json(
          { success: false, error: 'Unauthorized - No token provided' },
          { status: 401 }
        );
      }

      const payload = verifyToken(token);

      if (!payload) {
        return NextResponse.json(
          { success: false, error: 'Unauthorized - Invalid token' },
          { status: 401 }
        );
      }

      req.user = payload;
      return handler(req);
    } catch (error) {
      return NextResponse.json(
        { success: false, error: 'Authentication error' },
        { status: 401 }
      );
    }
  };
}
