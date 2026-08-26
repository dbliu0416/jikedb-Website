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
      <div className="max-w-4xl mx-auto px-6 py-20">
        <BackButton />
        <h1 className="text-3xl font-bold">文章不存在</h1>
      </div>
    );
  }

  const htmlContent = marked(post.content);

  return (
    <article className="max-w-4xl mx-auto px-6 py-20">
      <BackButton />
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <time className="text-text-secondary">{post.date}</time>
      <div
        className="prose prose-stone max-w-none mt-10"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </article>
  );
}