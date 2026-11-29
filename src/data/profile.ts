// 화면에 보여줄 프로필과 링크 데이터를 한곳에 모아 둔 파일입니다.
// 지금은 보여주기용 더미값이며, 나중에 이 파일만 고치면 실제 내용으로 바뀝니다.

// 링크 카드 하나가 가지는 정보의 형태(타입)
export type LinkItem = {
  title: string; // 카드에 표시될 이름
  url: string; // 클릭하면 이동할 주소
  description?: string; // 카드 아래 작은 설명 (선택)
};

export const profile = {
  name: "홍길동",
  bio: "한 줄 소개를 여기에 적어 주세요",
  // public 폴더 기준 경로입니다. 실제 사진은 public/에 넣고 경로만 바꾸면 됩니다.
  imageUrl: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  { title: "GitHub", url: "https://github.com", description: "github.com/username" },
  { title: "LinkedIn", url: "https://www.linkedin.com", description: "linkedin.com/in/username" },
  { title: "Blog", url: "https://example.com", description: "example.com" },
];
