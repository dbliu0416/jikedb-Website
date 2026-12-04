import { BackButton } from "../../components";
import { entertainmentLinks } from "@/data/site-links";

export default function Entertainment() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      {/* 返回按钮 */}
      <BackButton />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {entertainmentLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <div className="card card-hover card-cta h-full p-6">
              <h2 className="mb-2 text-base font-semibold tracking-tight text-text-primary">
                {link.name}
              </h2>
              {link.descriptions.map((description, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-text-secondary"
                >
                  {description}
                </p>
              ))}
              <span className="cta">点击跳转</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
