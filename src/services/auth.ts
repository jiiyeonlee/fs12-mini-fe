import type {
  AuthResponse,
  EmailAvailabilityResponse,
  LoginRequest,
  SignupRequest,
} from "@/types/auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

const requestAuth = async (
  path: string,
  body: SignupRequest | LoginRequest
): Promise<AuthResponse> => {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "인증 요청에 실패했습니다.");
  }

  return data;
};

export const signup = (data: SignupRequest): Promise<AuthResponse> =>
  requestAuth("/auth/signup", data);

export const login = (data: LoginRequest): Promise<AuthResponse> =>
  requestAuth("/auth/login", data);

export const checkEmailAvailability = async (
  email: string
): Promise<EmailAvailabilityResponse> => {
  const res = await fetch(
    `${BASE_URL}/auth/check-email?email=${encodeURIComponent(email)}`,
    { credentials: "include" }
  );
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "이메일 중복 확인에 실패했습니다.");
  }

  return data;
};
