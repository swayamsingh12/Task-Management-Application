import { RegisterBody, LoginBody } from '../types';



const MIN_PASSWORD_LENGTH = 6;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body: unknown): { error?: string; data?: RegisterBody } {
  if (!body || typeof body !== 'object') {
    return { error: 'Body must be an object with email and password' };
  }
  const { email, password } = body as Record<string, unknown>;
  if (typeof email !== 'string' || !email.trim()) {
    return { error: 'Email is required' };
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return { error: 'Invalid email format' };
  }
  if (typeof password !== 'string') {
    return { error: 'Password is required' };
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return { error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` };
  }
  return { data: { email: email.trim().toLowerCase(), password } };
}

export function validateLogin(body: unknown): { error?: string; data?: LoginBody } {
  if (!body || typeof body !== 'object') {
    return { error: 'Body must be an object with email and password' };
  }
  const { email, password } = body as Record<string, unknown>;
  if (typeof email !== 'string' || !email.trim()) {
    return { error: 'Email is required' };
  }
  if (typeof password !== 'string' || !password) {
    return { error: 'Password is required' };
  }
  return { data: { email: email.trim().toLowerCase(), password } };
}
