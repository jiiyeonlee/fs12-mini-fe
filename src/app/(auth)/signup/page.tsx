"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useSignup } from "@/hooks/queries/useAuth";

export default function SignupPage() {
  const router = useRouter();
  const { mutate: signup, isPending, error } = useSignup();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    signup(
      { name, email, password },
      {
        onSuccess: () => router.replace("/login"),
      }
    );
  };

  const errorMessage = error instanceof Error ? error.message : null;

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>회원가입</h1>
        <p className="auth-description">새 계정을 만들어 시작하세요.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            이름
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              required
            />
          </label>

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
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>

          {errorMessage && (
            <p className="auth-error" role="alert">
              {errorMessage}
            </p>
          )}

          <button type="submit" disabled={isPending}>
            {isPending ? "가입 중..." : "회원가입"}
          </button>
        </form>

        <p className="auth-link">
          이미 계정이 있나요? <Link href="/login">로그인</Link>
        </p>
      </section>
    </main>
  );
}
