import fs from "fs";
import path from "path";
import matter from "gray-matter";
import {
  aiLinks,
  entertainmentLinks,
  toolLinks,
  type SiteLink,
} from "@/data/site-links";
import type { SearchCategory, SearchEntry } from "@/lib/search";

function toEntries(links: SiteLink[], category: SearchCategory) {
  return links.map<SearchEntry>((link) => ({
    name: link.name,
    description: link.descriptions.join(" "),
    href: link.href,
    category,
    external: link.external,
  }));
}

function getPostEntries() {
  const postsDir = path.join(process.cwd(), "content/posts");
  if (!fs.existsSync(postsDir)) return [];

  return fs
    .readdirSync(postsDir)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map<SearchEntry>((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "");
      const fileContents = fs.readFileSync(path.join(postsDir, fileName), "utf8");
      const { data } = matter(fileContents);

      return {
        name: data.title || slug,
        description: data.excerpt || "",
        href: `/blog/${slug}`,
        category: "博客",
        external: false,
      };
    });
}

/** 首页全局搜索的索引：博客文章 + 工具 / AI / 娱乐里的全部链接 */
export function getSearchEntries(): SearchEntry[] {
  return [
    ...getPostEntries(),
    ...toEntries(toolLinks, "工具"),
    ...toEntries(aiLinks, "AI"),
    ...toEntries(entertainmentLinks, "娱乐"),
  ];
}
