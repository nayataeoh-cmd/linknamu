export interface LinkItem {
  id: string;
  title: string;
  url: string;
  description?: string;
}

export interface Profile {
  name: string;
  bio: string;
  imageUrl: string;
  links: LinkItem[];
}

// 보여 주기용 더미 값입니다. 진짜 내용은 나중에 여기만 바꾸면 됩니다.
export const profile: Profile = {
  name: "김태오",
  bio: "바이브 코딩 배우고 있는 사람",
  imageUrl: "/profile.svg",
  links: [
    {
      id: "github",
      title: "GitHub",
      url: "https://github.com/username",
      description: "코드와 프로젝트 모음",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      url: "https://www.linkedin.com/in/username",
      description: "경력과 이력",
    },
    {
      id: "blog",
      title: "Blog",
      url: "https://example.com/blog",
      description: "배운 것 정리",
    },
  ],
};

export function findLinkById(linkId: string): LinkItem | undefined {
  return profile.links.find(function matchesId(link) {
    return link.id === linkId;
  });
}
