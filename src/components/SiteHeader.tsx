"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const displayName = user?.name ?? "";
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <Link href="/" className="header-logo">
          <span className="logo-star" aria-hidden="true">✦</span> MY DRAMA DIARY
        </Link>
        <div className="header-right">
          <Link href={user ? "/products" : "/login"} className="user-chip">
            <span className="avatar">{displayName[0] || "?"}</span>
            <span>{displayName || "로그인"}</span>
          </Link>
          <button type="button" className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={menuOpen} aria-controls="site-navigation">
            <span /><span /><span />
          </button>
        </div>
      </header>

      {menuOpen && <button type="button" className="nav-overlay" aria-label="메뉴 닫기" onClick={closeMenu} />}

      <nav id="site-navigation" className={`nav-drawer ${menuOpen ? "open" : ""}`} aria-label="전체 메뉴">
        <span className="ribbon">MENU ✦</span>
        <div className="drawer-user">
          <span className="avatar avatar-large">{displayName[0] || "?"}</span>
          <div><strong>{displayName || "게스트"}</strong><small>{user ? "환영해요!" : "로그인이 필요해요"}</small></div>
        </div>
        <Link href="/" onClick={closeMenu}>📚 전체보기</Link>
        {user ? <>
          <Link href="/products/new" onClick={closeMenu}>📝 새 일기 쓰기</Link>
          <Link href="/products" onClick={closeMenu}>🙋 마이페이지</Link>
          <button type="button" className="drawer-btn logout" onClick={logout}>🚪 로그아웃</button>
        </> : <>
          <Link href="/login" onClick={closeMenu}>🔑 로그인</Link>
          <Link href="/signup" onClick={closeMenu}>✍️ 회원가입</Link>
        </>}
      </nav>
    </>
  );
}
