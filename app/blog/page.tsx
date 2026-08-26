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
    <div className="max-w-4xl mx-auto px-6 py-20">
      <BackButton />

      {posts.length === 0 ? (
        <p className="text-text-secondary">暂无文章，请在 content/posts/ 下添加 .mdx 文件。</p>
      ) : (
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
      )}
    </div>
  );
}