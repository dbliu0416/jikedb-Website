import Link from "next/link";

// 临时文章数据，后面会改成从文件读取
const posts = [
  {
    slug: "hello-world",
    title: "Hello World",
    date: "2024-01-15",
    excerpt: "这是我的第一篇博客文章，记录建站的初衷。",
  },
  {
    slug: "first-post",
    title: "我的第一个工具",
    date: "2024-01-20",
    excerpt: "分享我开发的第一个在线小工具。",
  },
];

export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold mb-10">博客</h1>

      <div className="space-y-8">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="block group"
          >
            <article className="py-6 border-b border-border">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-medium group-hover:underline">
                  {post.title}
                </h2>
                <time className="text-sm text-text-secondary shrink-0 ml-4">
                  {post.date}
                </time>
              </div>
              <p className="text-text-secondary">{post.excerpt}</p>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}