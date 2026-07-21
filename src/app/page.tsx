"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const popular = [
  { title: "눈물의 여왕", initial: "눈", platform: "TVING", platformClass: "tving", color: "#e08594", stars: 4, text: "결말까지 보고 나니 여운이 진하네요, 다들 어떻게...", author: "하니", time: "07.12", comments: 128, flag: "pink" },
  { title: "무빙", initial: "무", platform: "Disney+", platformClass: "disney", color: "#a084c7", stars: 4, text: "조인성 회차 보고 정주행 각 잡았습니다 진짜 미쳤어요", author: "드라마덕후", time: "07.11", comments: 96, flag: "purple" },
  { title: "선재 업고 튀어", initial: "선", platform: "wavve", platformClass: "wavve", color: "#e0b840", stars: 4, text: "재방 필수 장면 모음, 미니앨범 씬은 세 번 봤어요", author: "변우석최고", time: "07.09", comments: 74, flag: "yellow" },
];

const latest = [
  { title: "정신병동에도 아침이 와요", initial: "정", platform: "Netflix", platformClass: "netflix", color: "#3fa393", stars: 5, text: "대사 필사하면서 봤어요, 마음이 따뜻해지는 드라마", author: "메모광", time: "방금 전", flag: "teal" },
  { title: "사랑한다고 말해줘", initial: "사", platform: "쿠팡플레이", platformClass: "coupang", color: "#d67a76", stars: 4, text: "1화만 보고 반했어요, 정우성 목소리 진짜 좋다", author: "새내기시청자", time: "12분 전", flag: "coral" },
  { title: "폭싹 속았수다", initial: "폭", platform: "Netflix", platformClass: "netflix", color: "#6f97c9", stars: 4, text: "OST 리스트 정리해봤어요, 다들 들어보세요 링크는...", author: "플레이리스트", time: "1시간 전", flag: "blue" },
];

type Diary = (typeof popular)[number] | (typeof latest)[number];

function DiaryCard({ diary, isNew = false }: { diary: Diary; isNew?: boolean }) {
  return (
    <li className="post-card">
      <div className="card-top-row">
        <div className="poster-thumb" style={{ background: diary.color }}>
          <span className={`flag flag-${diary.flag}`} />
          <span>{diary.initial}</span>
        </div>
        <div className="card-head">
          <div className="title-row">
            <h3><a href="#">{diary.title}</a></h3>
            <span className={`ott-badge ott-${diary.platformClass}`}>{diary.platform}</span>
          </div>
          <span className="stars" aria-label={`5점 만점에 ${diary.stars}점`}>
            {"★".repeat(diary.stars)}<span>{"★".repeat(5 - diary.stars)}</span>
          </span>
        </div>
      </div>
      <p className="excerpt">{diary.text}</p>
      <p className="meta-row">
        <span>{diary.author}</span><span>·</span><span>{diary.time}</span><span>·</span>
        {isNew ? <span className="new-badge">NEW</span> : <span className="comment-badge">💬 {"comments" in diary ? diary.comments : 0}</span>}
      </p>
    </li>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const name = user?.name || "게스트";

  return (
    <div className="home-page">
      <header className="site-header">
        <Link href="/" className="header-logo"><span className="logo-star" aria-hidden="true">✦</span> MY DRAMA DIARY</Link>
        <div className="header-right">
          <Link href={user ? "/products" : "/login"} className="user-chip"><span className="avatar">{name[0]}</span><span>{name}</span></Link>
          <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="메뉴 열기" aria-expanded={menuOpen}><span /><span /><span /></button>
        </div>
      </header>
      {menuOpen && <button className="nav-overlay" aria-label="메뉴 닫기" onClick={() => setMenuOpen(false)} />}
      <nav className={`nav-drawer ${menuOpen ? "open" : ""}`} aria-label="전체 메뉴">
        <span className="ribbon">MENU ✦</span>
        <div className="drawer-user"><span className="avatar avatar-large">{name[0]}</span><div><strong>{name}</strong><small>{user ? "환영해요!" : "로그인이 필요해요"}</small></div></div>
        <a href="#popular">📚 전체보기</a>
        {user ? <><Link href="/products/new">📝 새 일기 쓰기</Link><Link href="/products">🙋 마이페이지</Link><button className="drawer-btn logout" onClick={logout}>🚪 로그아웃</button></> : <><Link href="/login">🔑 로그인</Link><Link href="/signup">✍️ 회원가입</Link></>}
      </nav>

      <section className="page-header">
        <i className="sparkle s1">✦</i><i className="sparkle s2">☆</i><i className="sparkle s3">✧</i><i className="sparkle s4">★</i>
        <h1>오늘의 드라마 일기장 🎬</h1>
        <p>다들 어떤 드라마 보고 계세요?</p>
      </section>

      <main className="diary-main">
        <section className="section-block" id="popular">
          <div className="section-head"><h2><span className="section-badge hot">🔥</span> 댓글 많은 일기</h2><a href="#">더보기 →</a></div>
          <ul className="post-list">{popular.map((diary) => <DiaryCard key={diary.title} diary={diary} />)}</ul>
        </section>
        <section className="section-block">
          <div className="section-head"><h2><span className="section-badge fresh">🆕</span> 방금 올라온 일기</h2><a href="#">더보기 →</a></div>
          <ul className="post-list">{latest.map((diary) => <DiaryCard key={diary.title} diary={diary} isNew />)}</ul>
        </section>
        <div className="view-all-wrap">{user ? <Link href="/products/new" className="view-all-btn">새 일기 쓰러가기 ✦</Link> : <Link href="/login" className="view-all-btn">로그인하고 일기 쓰기 →</Link>}</div>
      </main>
    </div>
  );
}
