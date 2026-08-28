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
    <div className="max-w-6xl mx-auto px-6 py-20">
      {/* 搜索栏 */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="搜索动作名称、目标肌群、器材..."
          className="w-full p-4 border border-border rounded-lg bg-bg-secondary text-lg focus:outline-none focus:border-text-primary"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {/* 分类筛选 */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => handleCategoryChange("all")}
          className={`px-4 py-2 rounded-full text-sm border transition-colors ${
            category === "all"
              ? "bg-accent text-white border-accent"
              : "border-border text-text-secondary hover:border-text-primary"
          }`}
        >
          全部
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-4 py-2 rounded-full text-sm border transition-colors ${
              category === cat
                ? "bg-accent text-white border-accent"
                : "border-border text-text-secondary hover:border-text-primary"
            }`}
          >
            {CATEGORY_MAP[cat]}
          </button>
        ))}
      </div>

      {/* 数量提示 */}
      <p className="text-sm text-text-secondary mb-6">
        共 {filtered.length} 个动作
      </p>

      {/* 动作卡片列表 */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {paginated.map((item, index) => (
          <Link
            key={item.id}
            href={`/tools/exercises/${item.id}`}
            className="group border border-border rounded-lg overflow-hidden hover:border-text-primary transition-colors"
            style={{ animationDelay: `${index * 0.03}s` }}
          >
            <div className="aspect-square bg-bg-secondary relative overflow-hidden">
              <img
                src={`/exercises/images/${item.image.split("/").pop()}`}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <div className="p-3">
              <h3 className="font-medium text-sm leading-tight mb-1 line-clamp-2">
                {item.name}
              </h3>
              <p className="text-xs text-text-secondary">
                {CATEGORY_MAP[item.category] || item.category}
              </p>
              <p className="text-xs text-text-secondary mt-1">
                {item.equipment}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* 分页 */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-3 py-2 text-sm border border-border rounded disabled:opacity-30 hover:border-text-primary transition-colors"
          >
            上一页
          </button>
          <span className="text-sm text-text-secondary px-4">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="px-3 py-2 text-sm border border-border rounded disabled:opacity-30 hover:border-text-primary transition-colors"
          >
            下一页
          </button>
        </div>
      )}

      {/* 版权声明 */}
      <div className="mt-16 pt-8 border-t border-border">
        <p className="text-xs text-text-secondary text-center">
          数据来源：
          <a
            href="https://github.com/hasaneyldrm/exercises-dataset"
            target="_blank"
            rel="noopener noreferrer"
            className="underline ml-1"
          >
            exercises-dataset
          </a>{" "}
          (MIT License)
        </p>
        <p className="text-xs text-text-secondary text-center mt-1">
          © Gym visual —{" "}
          <a
            href="https://gymvisual.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            https://gymvisual.com/
          </a>
        </p>
      </div>
    </div>
  );
}