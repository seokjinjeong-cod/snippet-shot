import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Snippet Shot — 코드 스니펫 이미지 메이커",
  description:
    "코드를 붙여넣으면 맥OS 윈도우 풍의 예쁜 이미지로 만들어주는 도구. 그라데이션 배경, 문법 하이라이트, PNG 다운로드 & 클립보드 복사 지원.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0b0d12] text-zinc-100">
        {children}
      </body>
    </html>
  );
}
