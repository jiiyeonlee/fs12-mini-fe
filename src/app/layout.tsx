import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import QueryProvider from "@/contexts/QueryProvider";

export const metadata: Metadata = { title: "드라마 다이어리", description: "함께 나누는 나만의 드라마 기록" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ko"><body><QueryProvider><AuthProvider>{children}</AuthProvider></QueryProvider></body></html>;
}
