import Link from "next/link";
import GlobalSearch from "@/components/GlobalSearch";
import Hitokoto from "@/components/Hitokoto";
import { getSearchEntries } from "@/lib/search-index";

const sections = [
  { href: "/blog", name: "博客 →", description: "技术文章、学习笔记、开发心得" },
  { href: "/tools", name: "工具 →", description: "在线小工具，提升开发效率" },
  { href: "/ai", name: "AI →", description: "国内外主流AI平台，智能问答、创作助手" },
  {
    href: "/entertainment",
    name: "娱乐 →",
    description: "影音Web推荐，社区资讯",
  },
];

export default function Home() {
  const searchEntries = getSearchEntries();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <section className="mb-14 sm:mb-16">
        <h1 className="text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">进,无止境</h1>
        <div className="mt-6 sm:mt-8">
          <GlobalSearch entries={searchEntries} />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="card card-hover group block p-7"
          >
            <h2 className="mb-2 text-base font-semibold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-accent-strong">
              {section.name}
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              {section.description}
            </p>
          </Link>
        ))}
      </section>

      <Hitokoto />
    </div>
  );
}
