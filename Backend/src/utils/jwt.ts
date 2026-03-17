import jwt from 'jsonwebtoken';


const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET ?? 'access-secret-change-in-production';
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET ?? 'refresh-secret-change-in-production';

// Short-lived: client uses this for API requests. 15 min is common.
const ACCESS_EXPIRES_IN = '15m';
// Long-lived: used only to get a new access token. 7 days is common.
const REFRESH_EXPIRES_IN = '7d';

export interface TokenPayload {
  userId: string;
  email: string;
}

/**
 * Generate access token (short-lived) for authenticated requests.
 */
export function signAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRES_IN });
}

/**
 * Generate refresh token (long-lived) to obtain new access tokens.
 */
export function signRefreshToken(payload: TokenPayload): string {
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRES_IN });
}

/**
 * Verify access token and return payload
 */
export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, ACCESS_SECRET) as TokenPayload;
}

/**
 * Verify refresh token and return payload
 */
export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, REFRESH_SECRET) as TokenPayload;
}
