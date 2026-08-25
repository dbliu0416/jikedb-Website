export default async function BlogPost({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  return (
    <article className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold mb-4">文章标题</h1>
      <time className="text-text-secondary">2024-01-15</time>

      <div className="prose prose-stone max-w-none mt-10">
        <p>这里是文章内容。还没写呢...后面会改成从 MDX 文件读取。</p>
        <p>文章 slug: {slug}</p>
      </div>
    </article>
  );
}