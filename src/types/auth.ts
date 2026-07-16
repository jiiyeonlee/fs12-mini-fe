export interface SignupRequest {
  email: string;
  password: string;
  name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface EmailAvailabilityResponse {
  email: string;
  available: boolean;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user?: {
    id: number;
    email: string;
    name: string;
  };
}
