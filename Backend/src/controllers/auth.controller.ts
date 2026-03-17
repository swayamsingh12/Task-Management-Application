import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { hashPassword, comparePassword } from '../utils/hash';
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from '../utils/jwt';
import {
  validateRegister,
  validateLogin,
} from '../validators/auth.validator';

/**
 * POST /auth/register
 * Create a new user
 */
export async function register(req: Request, res: Response): Promise<void> {
  const validation = validateRegister(req.body);
  if (validation.error) {
    res.status(400).json({ error: validation.error });
    return;
  }

  const { email, password } = validation.data!;

  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    res.status(409).json({ error: 'Email already registered' });
    return;
  }


  const hashedPassword = await hashPassword(password);

  await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
    },
  });

  
  res.status(201).json({
    message: 'User registered successfully',
  });
}

/**
 * POST /auth/login
 * Authenticate user and return tokens
 */
export async function login(req: Request, res: Response): Promise<void> {
  const validation = validateLogin(req.body);

  if (validation.error) {
    res.status(400).json({ error: validation.error });
    return;
  }

  const { email, password } = validation.data!;

  // Find user
  const user = await prisma.user.findUnique({
    where: { email },
  });
  if (!user) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  // Compare password
  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  // Include userId + email because TokenPayload requires both fields
  const payload = { userId: user.id, email: user.email };

  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  res.json({
    accessToken,
    refreshToken,
    expiresIn: 15 * 60, // 15 minutes
    user: {
      id: user.id,
      email: user.email,
    },
  });
}

/**
 * POST /auth/refresh
 * Generate new access token using refresh token
 */
export async function refresh(req: Request, res: Response): Promise<void> {
  const { refreshToken } = req.body ?? {};
  if (!refreshToken) {
    res.status(400).json({ error: 'Refresh token is required' });
    return;
  }

  try {
    // Verify refresh token
    const payload = verifyRefreshToken(refreshToken);

    // Generate new access token from refresh-token payload
    const newAccessToken = signAccessToken({
      userId: payload.userId,
      email: payload.email,
    });

    res.json({
      accessToken: newAccessToken,
      expiresIn: 15 * 60,
    });
  } catch {
    res.status(401).json({
      error: 'Invalid or expired refresh token',
    });
  }
}

/**
 * POST /auth/logout
 * Client removes tokens 
 */
export async function logout(_req: Request, res: Response): Promise<void> {
  
  res.json({
    message: 'Logged out successfully',
  });
}