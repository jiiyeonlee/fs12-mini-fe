"use client";

import { useAuth } from "@/contexts/AuthContext";

export default function ProductsPage() {
  const { user, logout } = useAuth();

  return (
    <main className="products-page">
      <div>
        <p>{user ? `${user.name}님, 환영합니다.` : "상품을 둘러보세요."}</p>
        <h1>상품 목록</h1>
      </div>
      {user && <button onClick={logout}>로그아웃</button>}
    </main>
  );
}
