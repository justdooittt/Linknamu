import type { LinkItem } from "@/data/profile";

// 와이어프레임 하단의 링크 카드 하나
export default function LinkCard({ title, url, description }: LinkItem) {
  return (
    <a
      href={url}
      // 새 탭에서 열고, 열린 페이지가 원래 페이지에 접근하지 못하도록 막습니다
      target="_blank"
      rel="noopener noreferrer"
      // group: 카드에 마우스를 올리면 안쪽 화살표도 함께 움직이게 하려고 붙입니다
      // 그림자 대신 얇은 테두리만 쓰고, hover 시 테두리와 배경색만 살짝 바뀝니다
      className="group flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-5 py-4 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/60"
    >
      {/* 왼쪽: 제목과 설명 (왼쪽 정렬이 목록을 더 읽기 쉽게 만듭니다) */}
      <span className="min-w-0">
        <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {title}
        </span>
        {description && (
          <span className="mt-0.5 block truncate text-xs text-zinc-500 dark:text-zinc-400">
            {description}
          </span>
        )}
      </span>
      {/* 오른쪽: 외부 링크임을 알려 주는 작은 화살표 (장식용이라 스크린리더에서는 숨김) */}
      <span
        aria-hidden="true"
        className="ml-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-600 dark:group-hover:text-zinc-300"
      >
        ↗
      </span>
    </a>
  );
}
