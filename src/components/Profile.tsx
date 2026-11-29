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
        width={128}
        height={128}
        priority
        className="h-32 w-32 rounded-full object-cover ring-2 ring-zinc-200"
      />
      <h1 className="mt-5 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-sm text-zinc-500">{bio}</p>
    </section>
  );
}
