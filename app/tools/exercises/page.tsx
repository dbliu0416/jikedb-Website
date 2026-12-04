"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import exercisesData from "@/data/exercises_zh.json";

const CATEGORY_MAP: Record<string, string> = {
  waist: "腰部",
  "upper legs": "大腿",
  back: "背部",
  "lower legs": "小腿",
  chest: "胸部",
  "upper arms": "上臂",
  cardio: "有氧",
  shoulders: "肩部",
  "lower arms": "前臂",
  neck: "颈部",
};

const PAGE_SIZE = 24;

export default function ExercisesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);

  const categories = Object.keys(CATEGORY_MAP);

  const filtered = useMemo(() => {
    return exercisesData.filter((item) => {
      const matchSearch =
        !search ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.target.toLowerCase().includes(search.toLowerCase()) ||
        item.equipment.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "all" || item.category === category;
      return matchSearch && matchCategory;
    });
  }, [search, category]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      {/* 搜索栏 */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="搜索动作名称、目标肌群、器材..."
          className="field text-base"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {/* 分类筛选 */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => handleCategoryChange("all")}
          className={`chip ${
            category === "all"
              ? "chip-active"
              : ""
          }`}
        >
          全部
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`chip ${
              category === cat
                ? "chip-active"
                : ""
            }`}
          >
            {CATEGORY_MAP[cat]}
          </button>
        ))}
      </div>

      {/* 数量提示 */}
      <p className="mb-6 text-sm text-text-secondary">
        共 {filtered.length} 个动作
      </p>

      {/* 动作卡片列表 */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {paginated.map((item, index) => (
          <Link
            key={item.id}
            href={`/tools/exercises/${item.id}`}
            className="card card-hover group block overflow-hidden"
            style={{ animationDelay: `${index * 0.03}s` }}
          >
            <div className="relative aspect-square overflow-hidden bg-surface-muted">
              <img
                src={`/exercises/images/${item.image.split("/").pop()}`}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="p-3.5">
              <h3 className="mb-1 line-clamp-2 text-sm font-medium leading-snug text-text-primary">
                {item.name}
              </h3>
              <p className="text-xs text-text-secondary">
                {CATEGORY_MAP[item.category] || item.category}
              </p>
              <p className="mt-1 text-xs text-text-muted">
                {item.equipment}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* 分页 */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="btn-page"
          >
            上一页
          </button>
          <span className="px-4 text-sm text-text-secondary">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="btn-page"
          >
            下一页
          </button>
        </div>
      )}

      {/* 版权声明 */}
      <div className="mt-16 border-t border-border pt-8">
        <p className="text-center text-xs text-text-muted">
          数据来源：
          <a
            href="https://github.com/hasaneyldrm/exercises-dataset"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-strong"
          >
            exercises-dataset
          </a>{" "}
          (MIT License)
        </p>
        <p className="mt-1 text-center text-xs text-text-muted">
          © Gym visual —{" "}
          <a
            href="https://gymvisual.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-strong"
          >
            https://gymvisual.com/
          </a>
        </p>
      </div>
    </div>
  );
}
