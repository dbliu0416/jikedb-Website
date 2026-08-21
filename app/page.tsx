import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <section className="mb-20">
        <h1 className="text-4xl font-bold mb-6">你好，我是 JIKE</h1>
        <p className="text-xl text-text-secondary leading-relaxed max-w-2xl">
          一名 Java 后端开发者，热爱技术，喜欢折腾。这里是我的个人空间，
          记录学习笔记、分享开发工具。
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Link
          href="/blog"
          className="group p-8 border border-border rounded-lg hover:border-text-primary transition-colors"
        >
          <h2 className="text-xl font-semibold mb-3 group-hover:underline">
            博客 →
          </h2>
          <p className="text-text-secondary">
            技术文章、学习笔记、开发心得
          </p>
        </Link>

        <Link
          href="/tools"
          className="group p-8 border border-border rounded-lg hover:border-text-primary transition-colors"
        >
          <h2 className="text-xl font-semibold mb-3 group-hover:underline">
            工具 →
          </h2>
          <p className="text-text-secondary">
            在线小工具，提升开发效率
          </p>
        </Link>
      </section>
    </div>
  );
}