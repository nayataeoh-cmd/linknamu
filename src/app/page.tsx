import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

// wireframe.png 구성: 원형 프로필 사진 → 이름 → 한 줄 소개 → 세로 링크 카드 목록
export default function HomePage() {
  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-7 pb-10 pt-20 sm:px-8 sm:pt-24">
      {/* 다크모드 전환 (PRD 기능, 와이어프레임 흐름을 가리지 않도록 모서리에 배치) */}
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>

      <ProfileHeader name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />

      <LinkList links={profile.links} />

      <footer className="mt-auto pt-16 text-center text-xs tracking-wide text-rose-900/50 dark:text-rose-100/40">
        🎄 링크나무
      </footer>
    </main>
  );
}
