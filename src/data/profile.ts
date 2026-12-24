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
  name: "김개발",
  bio: "풀스택 개발자 : 요즘에는 AI 개발에 관심이 많아요",
  // 원형으로 표시되는 크기(224px)에 맞춤. .png를 붙여 SVG 대신 PNG로 받음 (next/image는 기본적으로 SVG를 거부)
  imageUrl: "https://placehold.co/224x224/orange/white.png",
  links: [
    {
      id: "github",
      title: "🐙 깃허브",
      url: "https://github.com/nayataeoh-cmd/",
      description: "코드와 프로젝트 모음",
    },
    {
      id: "blog",
      title: "📝 블로그",
      // 개인 블로그 주소가 정해지면 바꿀 것
      url: "https://blog.naver.com",
      description: "배운 것 정리",
    },
    {
      id: "email",
      title: "✉️ 이메일",
      url: "mailto:0000@00000",
      description: "0000@00000",
    },
  ],
};

export function findLinkById(linkId: string): LinkItem | undefined {
  return profile.links.find(function matchesId(link) {
    return link.id === linkId;
  });
}
