import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";
import { profile, links } from "@/data/profile";

// 메인 페이지: 위에는 프로필, 아래에는 링크 카드 목록 (wireframe.png 구조)
export default function Home() {
  return (
    // max-w-md 로 폭을 휴대폰 화면 정도로 제한하고 가운데 정렬합니다 (모바일 우선)
    // 위아래 여백(py-20)을 넉넉히 두어 화면에 여유를 줍니다
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-4 py-20">
      <Profile name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />

      {/* 링크 카드를 세로로 나열합니다. 카드 간격(gap-3)을 좁혀 하나의 목록처럼 보이게 합니다 */}
      <ul className="mt-12 flex w-full flex-col gap-3">
        {links.map((link) => (
          <li key={link.url}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
