"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLogin } from "@/hooks/queries/useAuth";

export default function LoginPage() {
  const router = useRouter();
  const { login: setAuth } = useAuth();
  const { mutate: login, isPending, error } = useLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [responseError, setResponseError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResponseError(null);

    login(
      { email, password },
      {
        onSuccess: ({ accessToken, refreshToken, user }) => {
          if (!user) {
            setResponseError("로그인 응답에 사용자 정보가 없습니다.");
            return;
          }

          setAuth(accessToken, user, refreshToken);
          router.replace("/products");
        },
      }
    );
  };

  const errorMessage =
    responseError || (error instanceof Error ? error.message : null);

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>로그인</h1>
        <p className="auth-description">계정에 로그인해 서비스를 이용하세요.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            이메일
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label>
            비밀번호
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          {errorMessage && (
            <p className="auth-error" role="alert">
              {errorMessage}
            </p>
          )}

          <button type="submit" disabled={isPending}>
            {isPending ? "로그인 중..." : "로그인"}
          </button>
        </form>

        <p className="auth-link">
          아직 계정이 없나요? <Link href="/signup">회원가입</Link>
        </p>
      </section>
    </main>
  );
}
