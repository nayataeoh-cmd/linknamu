"use client";

import type { LinkItem } from "@/data/profile";

interface LinkCardProps {
  link: LinkItem;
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

export default function LinkCard({ link }: LinkCardProps) {
  function handleClick(): void {
    recordClick(link.id);
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="group flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white px-6 py-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-emerald-400"
    >
      <span className="min-w-0">
        <span className="block truncate font-semibold">{link.title}</span>
        {link.description && (
          <span className="mt-0.5 block truncate text-sm text-zinc-500 dark:text-zinc-400">
            {link.description}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className="shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-500"
      >
        →
      </span>
    </a>
  );
}
