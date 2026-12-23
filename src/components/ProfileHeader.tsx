import Image from "next/image";

interface ProfileHeaderProps {
  name: string;
  bio: string;
  imageUrl: string;
}

export default function ProfileHeader({ name, bio, imageUrl }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={imageUrl}
        alt={`${name} 프로필 사진`}
        width={224}
        height={224}
        priority
        className="h-44 w-44 rounded-full object-cover ring-4 ring-white shadow-md sm:h-56 sm:w-56 dark:ring-zinc-800"
      />
      <h1 className="mt-6 text-3xl font-bold tracking-tight">{name}</h1>
      <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{bio}</p>
    </header>
  );
}
