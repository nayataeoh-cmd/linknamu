import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

// wireframe.png 구성: 원형 프로필 사진 → 이름 → 한 줄 소개 → 세로 링크 카드 목록
export default function HomePage() {
  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-16 sm:pt-20">
      {/* 다크모드 전환 (PRD 기능, 와이어프레임 흐름을 가리지 않도록 모서리에 배치) */}
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <ProfileHeader name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />

      <ul className="mt-12 flex flex-col gap-6">
        {profile.links.map(function renderLink(link) {
          return (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          );
        })}
      </ul>

      <footer className="mt-auto pt-12 text-center text-xs text-zinc-400 dark:text-zinc-500">
        🌳 링크나무
      </footer>
    </main>
  );
}
