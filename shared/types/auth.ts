// Auth types (will be implemented in Phase 3 - User Story 1)
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  displayName: string;
}

export interface AuthResponse {
  user: any; // Will be typed properly in Phase 3
  message?: string;
}

export interface TokenPayload {
  userId: string;
  email: string;
}
