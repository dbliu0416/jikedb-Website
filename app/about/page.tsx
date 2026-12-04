import { BackButton } from "../../components";

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      {/* 返回按钮 */}
		  <BackButton />
      <h1 className="mb-10 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">关于本网址</h1>

      <div className="prose max-w-none">
        <section className="mb-10">
          <h2 className="mb-4 text-lg font-semibold tracking-tight text-text-primary">网址简介</h2>
          <p className="text-sm leading-relaxed text-text-secondary">
            本网址用于个人开发测试,所有功能及工具均为网上学习整理
          </p>
		  <p className="mt-2 text-sm leading-relaxed text-text-secondary">如有侵权,请联系删除</p>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-lg font-semibold tracking-tight text-text-primary">技术栈</h2>
          <div className="flex flex-wrap gap-2.5">
            {["Java", "Spring Boot", "MySQL", "Redis", "Git", "JavaScript", "TypeScript"].map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold tracking-tight text-text-primary">联系方式</h2>
          <p className="text-sm leading-relaxed text-text-secondary">
            如果你想和我交流，可以通过以下方式：
          </p>
          <ul className="mt-4 space-y-2 text-sm text-text-secondary">
            <li>Email: <a href="#" className="text-accent-strong underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent">jikedb@gmail.com</a></li>
            <li>QQ: 1931423887</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
