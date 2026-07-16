"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useCheckEmail, useSignup } from "@/hooks/queries/useAuth";

export default function SignupPage() {
  const router = useRouter();
  const { mutate: signup, isPending, error } = useSignup();
  const { mutate: checkEmail, isPending: isCheckingEmail, error: checkEmailError, reset: resetEmailCheck } = useCheckEmail();
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [confirm, setConfirm] = useState(""); const [formError, setFormError] = useState<string | null>(null);
  const [checkedEmail, setCheckedEmail] = useState<string | null>(null);
  const [isEmailAvailable, setIsEmailAvailable] = useState<boolean | null>(null);
  const normalizedEmail = email.trim().toLowerCase();
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
  const isEmailConfirmed = checkedEmail === normalizedEmail && isEmailAvailable === true;
  const passwordMismatch = confirm.length > 0 && password !== confirm;

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setCheckedEmail(null);
    setIsEmailAvailable(null);
    setFormError(null);
    resetEmailCheck();
  };

  const handleCheckEmail = () => {
    if (!isValidEmail) return;
    checkEmail(normalizedEmail, {
      onSuccess: ({ email: verifiedEmail, available }) => {
        setCheckedEmail(verifiedEmail);
        setIsEmailAvailable(available);
        setFormError(null);
      },
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (passwordMismatch) return setFormError(null);
    if (!isEmailConfirmed) return setFormError("이메일 중복 확인을 완료해 주세요.");
    setFormError(null); signup({ name, email: normalizedEmail, password }, { onSuccess: () => router.replace("/login") });
  };
  const errorMessage = formError || (error instanceof Error ? error.message : null);
  return <main className="auth-page signup-theme"><div className="auth-wrap">
    <i className="auth-sparkle as1">✦</i><i className="auth-sparkle as2">☆</i><i className="auth-sparkle as3">✧</i>
    <div className="brand-row"><Link href="/" className="brand">📔 드라마 다이어리</Link></div>
    <div className="hero-icon">✍️</div>
    <section className="auth-card"><h1>다이어리 새로 만들기</h1><p className="auth-description">가입하고 나만의 드라마 기록을 시작해요</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="signup-email">이메일</label>
          <div className="email-check-row">
            <input id="signup-email" type="email" placeholder="example@email.com" value={email} onChange={(e) => handleEmailChange(e.target.value)} autoComplete="email" aria-describedby="email-check-message" required />
            <button type="button" className="email-check-btn" onClick={handleCheckEmail} disabled={!isValidEmail || isCheckingEmail}>{isCheckingEmail ? "확인 중..." : "중복 확인"}</button>
          </div>
          <small id="email-check-message" className={isEmailAvailable === false ? "field-error" : isEmailConfirmed ? "field-success" : undefined}>
            {checkEmailError instanceof Error ? checkEmailError.message : isEmailAvailable === false ? "이미 사용 중인 이메일이에요." : isEmailConfirmed ? "사용 가능한 이메일이에요." : "이메일을 입력한 뒤 중복 확인해 주세요."}
          </small>
        </div>
        <label>이름<input type="text" placeholder="닉네임으로 사용할 이름" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required /></label>
        <label>비밀번호<input type="password" placeholder="8자 이상 입력해 주세요" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" minLength={8} required /></label>
        <label>비밀번호 확인<input type="password" placeholder="비밀번호를 한 번 더 입력해 주세요" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" minLength={8} aria-invalid={passwordMismatch} aria-describedby={passwordMismatch ? "password-match-error" : undefined} required />{passwordMismatch ? <small id="password-match-error" className="field-error" role="alert">비밀번호를 동일하게 입력해 주세요.</small> : <small>* 두 비밀번호가 같아야 해요</small>}</label>
        {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
        <button type="submit" disabled={isPending}>{isPending ? "가입 중..." : "회원가입 ✦"}</button>
      </form>
      <p className="auth-link">이미 계정이 있으신가요? <Link href="/login">로그인하기</Link></p>
    </section>
  </div></main>;
}
