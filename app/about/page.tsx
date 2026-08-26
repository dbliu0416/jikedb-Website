import { BackButton } from "../../components";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* 返回按钮 */}
		  <BackButton />
      <h1 className="text-3xl font-bold mb-10">关于本网址</h1>

      <div className="prose prose-stone max-w-none">
        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-4">网址简介</h2>
          <p className="text-text-secondary leading-relaxed">
            本网址用于个人开发测试,所有功能及工具均为网上学习整理
          </p>
		  <p>如有侵权,请联系删除</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-4">技术栈</h2>
          <div className="flex flex-wrap gap-3">
            {["Java", "Spring Boot", "MySQL", "Redis", "Git", "JavaScript", "TypeScript"].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-bg-secondary rounded-full text-sm">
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
            <li>Email: <a href="#" className="underline">jikedb@gmail.com</a></li>
            <li>QQ: 1931423887</li>
          </ul>
        </section>
      </div>
    </div>
  );
}