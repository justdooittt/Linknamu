import type { LinkItem } from "@/data/profile";

// 와이어프레임 하단의 링크 카드 하나
export default function LinkCard({ title, url, description }: LinkItem) {
  return (
    <a
      href={url}
      // 새 탭에서 열고, 열린 페이지가 원래 페이지에 접근하지 못하도록 막습니다
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="block font-semibold text-zinc-900">{title}</span>
      {description && (
        <span className="mt-0.5 block text-xs text-zinc-500">{description}</span>
      )}
    </a>
  );
}
