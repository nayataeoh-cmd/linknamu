"use client";

import type { LinkItem } from "@/data/profile";

interface LinkCardProps {
  link: LinkItem;
  clickCount: number;
  onLinkClick: (linkId: string) => void;
}

function recordClick(linkId: string): void {
  const payload = new Blob([JSON.stringify({ linkId })], { type: "application/json" });
  // sendBeacon은 페이지를 떠나는 중에도 요청이 끝까지 전송됩니다.
  if (navigator.sendBeacon?.("/api/clicks", payload)) {
    return;
  }
  void fetch("/api/clicks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ linkId }),
    keepalive: true,
  }).catch(function ignoreClickError() {
    // 클릭 수 기록 실패가 링크 이동을 막지 않도록 무시합니다.
  });
}

export default function LinkCard({ link, clickCount, onLinkClick }: LinkCardProps) {
  function handleClick(): void {
    recordClick(link.id);
    onLinkClick(link.id);
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="group flex items-center justify-between gap-4 rounded-3xl border border-white/60 bg-white/45 px-6 py-5 shadow-[0_8px_30px_-12px_rgba(120,20,35,0.35)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white dark:border-white/10 dark:bg-white/[0.07] dark:hover:bg-white/[0.12]"
    >
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-semibold">{link.title}</span>
        {link.description && (
          <span className="mt-1 block truncate text-[13px] text-rose-900/60 dark:text-rose-100/55">
            {link.description}
          </span>
        )}
      </span>
      <span className="flex shrink-0 items-center gap-3">
        <span className="text-xs tabular-nums text-rose-900/50 dark:text-rose-100/50">
          {clickCount.toLocaleString("ko-KR")}회
        </span>
        <span
          aria-hidden="true"
          className="text-rose-900/40 transition duration-300 group-hover:translate-x-0.5 group-hover:text-rose-900/70 dark:text-rose-100/40 dark:group-hover:text-rose-100/70"
        >
          →
        </span>
      </span>
    </a>
  );
}
