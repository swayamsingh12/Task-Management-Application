// Shared types for the API

export interface RegisterBody {
  email: string;
  password: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number; // seconds until access token expires (for client convenience)
}

// Express request with userId set by auth middleware
export interface AuthRequest {
  userId?: string;
}
