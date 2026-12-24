import Image from "next/image";

interface ProfileHeaderProps {
  name: string;
  bio: string;
  imageUrl: string;
}

export default function ProfileHeader({ name, bio, imageUrl }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 바깥 테두리 + 아래로 떨어지는 그림자로 살짝 떠 있는 입체감 */}
      <div className="rounded-full bg-white/30 p-1.5 shadow-[0_18px_40px_-12px_rgba(90,10,20,0.55)] ring-1 ring-white/50 backdrop-blur-sm dark:bg-white/10 dark:ring-white/15">
        <Image
          src={imageUrl}
          alt={`${name} 프로필 사진`}
          width={224}
          height={224}
          priority
          className="h-32 w-32 rounded-full object-cover sm:h-36 sm:w-36"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-white drop-shadow-[0_1px_2px_rgba(90,10,20,0.35)] sm:text-[28px]">
        {name}
      </h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-white/90 drop-shadow-[0_1px_2px_rgba(90,10,20,0.3)]">
        {bio}
      </p>
    </header>
  );
}
