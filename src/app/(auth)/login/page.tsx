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
    event.preventDefault(); setResponseError(null);
    login({ email, password }, { onSuccess: ({ accessToken, refreshToken, user }) => {
      if (!user) return setResponseError("로그인 응답에 사용자 정보가 없습니다.");
      setAuth(accessToken, user, refreshToken); router.replace("/");
    }});
  };

  const errorMessage = responseError || (error instanceof Error ? error.message : null);
  return <main className="auth-page login-theme"><div className="auth-wrap">
    <i className="auth-sparkle as1">✦</i><i className="auth-sparkle as2">☆</i><i className="auth-sparkle as3">✧</i>
    <div className="brand-row"><Link href="/" className="brand">📔 드라마 다이어리</Link></div>
    <div className="hero-icon">🎬</div>
    <section className="auth-card"><h1>다시 만나 반가워요</h1><p className="auth-description">오늘 본 드라마, 일기로 남겨볼까요?</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>이메일<input type="email" placeholder="example@email.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required /></label>
        <label>비밀번호<input type="password" placeholder="비밀번호를 입력해 주세요" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required /></label>
        {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
        <button type="submit" disabled={isPending}>{isPending ? "로그인 중..." : "로그인 ✦"}</button>
      </form>
      <p className="auth-link">아직 계정이 없으신가요? <Link href="/signup">회원가입하기</Link></p>
    </section>
  </div></main>;
}
