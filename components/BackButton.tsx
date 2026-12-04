"use client"; // 只有这个小组件是客户端组件

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button 
      onClick={() => router.back()} 
      className="-ml-2 mb-8 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-text-secondary
       transition-colors duration-200 hover:bg-surface-hover hover:text-text-primary"
    >
      &larr; 返回上一页
    </button>
  );
}
