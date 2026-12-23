import type { Metadata, Viewport } from "next";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | 링크나무`,
  description: profile.bio,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// 첫 화면이 그려지기 전에 테마를 적용해 밝은 화면이 깜빡이지 않게 합니다.
// 저장된 값이 없으면 시스템 설정을 따릅니다.
const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem("linknamu-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (saved === "dark" || (!saved && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh bg-zinc-50 text-zinc-900 antialiased transition-colors dark:bg-zinc-900 dark:text-zinc-100">
        {children}
      </body>
    </html>
  );
}
