"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, Fragment, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useCreateProduct } from "@/hooks/queries/useProducts";
import { uploadProductImage } from "@/services/products";

const ottOptions = [
  ["netflix", "Netflix"], ["tving", "TVING"], ["disney", "Disney+"],
  ["wavve", "wavve"], ["coupang", "쿠팡플레이"], ["etc", "기타"],
] as const;

export default function NewProductPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { mutateAsync: createProduct, isPending } = useCreateProduct();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dramaTitle, setDramaTitle] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("tving");
  const [rating, setRating] = useState(3);
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const busy = isPending || isUploading;
  const displayName = user?.name || "게스트";
  const completedTags = tags
    .split(",")
    .slice(0, -1)
    .map((tag) => tag.trim().replace(/^#+/, ""))
    .filter(Boolean);

  const handleImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setError(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("이미지 파일만 첨부할 수 있어요.");
    if (file.size > 5 * 1024 * 1024) return setError("이미지는 최대 5MB까지 첨부할 수 있어요.");
    setImage(file);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError(null);
    if (!localStorage.getItem("accessToken")) return router.push("/login");
    if (!image) return setError("포스터 또는 스틸컷 이미지를 첨부해 주세요.");
    try {
      setIsUploading(true);
      const s3Key = await uploadProductImage(image);
      setIsUploading(false);
      await createProduct({
        name: dramaTitle.trim(), dramaTitle: name.trim(), price: rating,
        category, s3Key, content: content.trim(),
        tags: completedTags.join(","),
      });
      router.push("/products");
    } catch (requestError) {
      setIsUploading(false);
      setError(requestError instanceof Error ? requestError.message : "등록 중 오류가 발생했습니다.");
    }
  };

  return <div className="write-page">
    <header className="site-header">
      <Link href="/" className="header-logo"><span className="logo-star" aria-hidden="true">✦</span> MY DRAMA DIARY</Link>
      <div className="header-right">
        <Link href={user ? "/products" : "/login"} className="user-chip"><span className="avatar">{displayName[0]}</span><span>{displayName}</span></Link>
        <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="메뉴 열기" aria-expanded={menuOpen}><span /><span /><span /></button>
      </div>
    </header>
    {menuOpen && <button className="nav-overlay" aria-label="메뉴 닫기" onClick={() => setMenuOpen(false)} />}
    <nav className={`nav-drawer ${menuOpen ? "open" : ""}`} aria-label="전체 메뉴">
      <span className="ribbon">MENU ✦</span>
      <div className="drawer-user"><span className="avatar avatar-large">{displayName[0]}</span><div><strong>{displayName}</strong><small>{user ? "환영해요!" : "로그인이 필요해요"}</small></div></div>
      <Link href="/">📚 전체보기</Link><Link href="/products/new">📝 새 일기 쓰기</Link>
      {user ? <><Link href="/products">🙋 마이페이지</Link><button className="drawer-btn logout" onClick={logout}>🚪 로그아웃</button></> : <Link href="/login">🔑 로그인</Link>}
    </nav>

    <main className="write-main">
      <Link href="/products" className="back-link">← 취소하고 목록으로</Link>
      <h1 className="write-title">새 드라마 일기 쓰기 📝</h1>
      <form className="write-card" onSubmit={handleSubmit}>
        <div className="write-field"><label htmlFor="drama-title">드라마 제목 <span>*</span></label><input id="drama-title" value={dramaTitle} onChange={(e) => setDramaTitle(e.target.value)} placeholder="예: 눈물의 여왕" required /></div>
        <fieldset className="write-field"><legend>어디서 봤나요? <span>*</span></legend><div className="ott-select">{ottOptions.map(([value,label]) => <span key={value}><input type="radio" id={`ott-${value}`} name="ott" value={value} checked={category === value} onChange={() => setCategory(value)} /><label htmlFor={`ott-${value}`}>{label}</label></span>)}</div></fieldset>
        <fieldset className="write-field"><legend>내 별점 <span>*</span></legend><div className="star-rating">{[5,4,3,2,1].map((star) => <Fragment key={star}><input type="radio" id={`star-${star}`} name="rating" value={star} checked={rating === star} onChange={() => setRating(star)} /><label htmlFor={`star-${star}`} aria-label={`${star}점`}>★</label></Fragment>)}</div></fieldset>
        <div className="write-field"><label htmlFor="review-title">일기 제목 <span>*</span></label><input id="review-title" value={name} onChange={(e) => setName(e.target.value)} placeholder="한 줄로 남기는 오늘의 소감" required /></div>
        <div className="write-field"><label htmlFor="poster-upload">포스터 / 스틸컷 첨부 <span>*</span></label><label className={`upload-box ${preview ? "has-preview" : ""}`} htmlFor="poster-upload">{preview ? <img src={preview} alt="선택한 이미지 미리보기" /> : <><b>🎬</b><strong>클릭해서 이미지 추가하기</strong><small>JPG · PNG, 최대 5MB</small></>}<input type="file" id="poster-upload" accept="image/*" onChange={handleImage} required /></label>{image && <small className="file-name">선택됨: {image.name}</small>}</div>
        <div className="write-field"><label htmlFor="content">내용 <span>*</span></label><textarea id="content" rows={8} value={content} onChange={(e) => setContent(e.target.value)} placeholder="오늘 본 드라마, 어떤 장면이 제일 좋았나요?" required /></div>
        <div className="write-field"><label htmlFor="tags">태그</label><input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="태그를 입력하고 쉼표(,)로 완료해 주세요" />{completedTags.length > 0 && <div className="tag-examples" aria-label="입력한 태그">{completedTags.map((tag, index) => <span key={`${tag}-${index}`}>#{tag}</span>)}</div>}</div>
        {error && <p className="write-error" role="alert">{error}</p>}
        <div className="write-actions"><Link href="/products" className="write-cancel">취소</Link><button type="submit" className="write-submit" disabled={busy}>{isUploading ? "이미지 올리는 중..." : isPending ? "등록 중..." : "등록하기 ✦"}</button></div>
      </form>
    </main>
  </div>;
}
