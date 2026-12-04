import Link from "next/link";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { BackButton } from "../../components";

function getPosts() {
  const postsDir = path.join(process.cwd(), "content/posts");

  if (!fs.existsSync(postsDir)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDir);

  return fileNames
    .filter((name) => name.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "");
      const fullPath = path.join(postsDir, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        date: data.date || "未知日期",
        excerpt: data.excerpt || "",
      };
    })
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export default function Blog() {
  const posts = getPosts();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <BackButton />

      {posts.length === 0 ? (
        <p className="text-sm text-text-secondary">暂无文章，请在 content/posts/ 下添加 .mdx 文件。</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block"
            >
              <article className="card card-hover p-6">
                <div className="mb-1.5 flex items-start justify-between gap-4">
                  <h2 className="text-base font-medium text-text-primary transition-colors duration-200 group-hover:text-accent-strong">
                    {post.title}
                  </h2>
                  <time className="shrink-0 whitespace-nowrap pt-0.5 text-xs text-text-muted">
                    {post.date}
                  </time>
                </div>
                <p className="text-sm leading-relaxed text-text-secondary">{post.excerpt}</p>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
