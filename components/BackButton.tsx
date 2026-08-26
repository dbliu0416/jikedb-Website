"use client"; // 只有这个小组件是客户端组件

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button 
      onClick={() => router.back()} 
      // className="mb-6 text-sm text-text-secondary hover:text-text-primary hover:underline transition-colors"
      className="group mb-8 flex items-center gap-2 rounded-lg px-4 py-3 -ml-2 text-sm text-text-secondary
       transition-all duration-300 hover:text-text-primary hover:font-bold hover:bg-bg-secondary active:scale-[0.98]"
    >
      &larr; 返回上一页
    </button>
  );
}