import Image from "next/image";

// Profile 컴포넌트가 바깥에서 받을 값들
type ProfileProps = {
  name: string;
  bio: string;
  imageUrl: string;
};

// 와이어프레임 상단: 원형 프로필 사진 + 이름 + 한 줄 소개
export default function Profile({ name, bio, imageUrl }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* rounded-full 로 사진을 원형으로 자릅니다 */}
      <Image
        src={imageUrl}
        alt={`${name} 프로필 사진`}
        width={96}
        height={96}
        priority
        // 사진 크기를 조금 줄이고 테두리를 얇고 옅게 해서 차분한 인상을 줍니다
        className="h-24 w-24 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
      />
      {/* tracking-tight: 글자 간격을 살짝 좁혀 제목을 단정하게 */}
      <h1 className="mt-5 text-lg font-semibold tracking-tight">{name}</h1>
      <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">{bio}</p>
    </section>
  );
}
