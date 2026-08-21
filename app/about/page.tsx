export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold mb-10">关于我</h1>

      <div className="prose prose-stone max-w-none">
        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-4">个人简介</h2>
          <p className="text-text-secondary leading-relaxed">
            我是一名 Java 后端开发者，对编程充满热情。
            喜欢探索新技术，也喜欢用代码解决实际问题。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-4">技术栈</h2>
          <div className="flex flex-wrap gap-3">
            {["Java", "Spring Boot", "MySQL", "Redis", "Docker", "Git", "JavaScript", "TypeScript"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-bg-secondary rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">联系方式</h2>
          <p className="text-text-secondary">
            如果你想和我交流，可以通过以下方式：
          </p>
          <ul className="mt-4 space-y-2 text-text-secondary">
            <li>GitHub: <a href="#" className="underline">your-github</a></li>
            <li>Email: your@email.com</li>
          </ul>
        </section>
      </div>
    </div>
  );
}