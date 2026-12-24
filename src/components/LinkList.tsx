"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";
import { ApiResponseError } from "@/lib/errors";
import { logger } from "@/lib/logger";

interface LinkListProps {
  links: LinkItem[];
}

type ClickCounts = Record<string, number>;

function isClickCounts(value: unknown): value is ClickCounts {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  return Object.values(value).every(function isNumber(count) {
    return typeof count === "number";
  });
}

async function fetchClickCounts(signal: AbortSignal): Promise<ClickCounts> {
  const response = await fetch("/api/clicks", { cache: "no-store", signal });
  if (!response.ok) {
    throw new ApiResponseError(`클릭 수 조회 실패: ${response.status}`, response.status);
  }
  const body: unknown = await response.json();
  const counts = typeof body === "object" && body !== null && "counts" in body ? body.counts : null;
  if (!isClickCounts(counts)) {
    throw new ApiResponseError("클릭 수 응답 형식이 올바르지 않습니다.", response.status);
  }
  return counts;
}

export default function LinkList({ links }: LinkListProps) {
  // 데이터를 받기 전에는 빈 객체 → 모든 카드가 0회로 보입니다.
  const [counts, setCounts] = useState<ClickCounts>({});

  useEffect(function loadClickCounts() {
    const controller = new AbortController();
    fetchClickCounts(controller.signal)
      .then(function applyCounts(serverCounts) {
        setCounts(serverCounts);
      })
      .catch(function keepZeroCounts(error: unknown) {
        // 페이지를 떠나 요청을 취소한 경우는 실패가 아닙니다.
        if (controller.signal.aborted) {
          return;
        }
        // 조회에 실패하면 0회 표시를 그대로 둡니다.
        logger.warn("클릭 수를 불러오지 못했습니다.", { error: String(error) });
      });
    return function cancelLoad() {
      controller.abort();
    };
  }, []);

  function handleLinkClick(linkId: string): void {
    // 서버 기록과 별개로 화면 숫자를 바로 1 올립니다.
    setCounts(function increment(previous) {
      return { ...previous, [linkId]: (previous[linkId] ?? 0) + 1 };
    });
  }

  return (
    <ul className="mt-12 flex flex-col gap-4 sm:gap-5">
      {links.map(function renderLink(link) {
        return (
          <li key={link.id}>
            <LinkCard link={link} clickCount={counts[link.id] ?? 0} onLinkClick={handleLinkClick} />
          </li>
        );
      })}
    </ul>
  );
}
