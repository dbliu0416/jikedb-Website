import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import { BackButton } from "../../../components";

function getPost(slug: string) {
  const fullPath = path.join(process.cwd(), "content/posts", `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    title: data.title || slug,
    date: data.date || "未知日期",
    content,
  };
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <BackButton />
        <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">文章不存在</h1>
      </div>
    );
  }

  const htmlContent = marked(post.content);

  return (
    <article className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <BackButton />
      <h1 className="text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">{post.title}</h1>
      <time className="mt-2 block text-xs text-text-muted">{post.date}</time>
      <div
        className="prose mt-10 max-w-none"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </article>
  );
}
