import exercisesData from "@/data/exercises_zh.json";
import Link from "next/link";

const CATEGORY_MAP: Record<string, string> = {
  waist: "腰部",
  "upper legs": "大腿",
  back: "背部",
  "lower legs": "小腿",
  chest: "胸部",
  "upper arms": "上臂",
  cardio: "有氧",
  shoulders: "肩部",
  "lower arms": "前臂",
  neck: "颈部",
};

function getExercise(id: string) {
  return exercisesData.find((item) => item.id === id) || null;
}

export default async function ExerciseDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
    const { id } = await params;
  const exercise = getExercise(id);

  if (!exercise) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <Link
          href="/tools/exercises"
          className="mb-8 inline-flex text-sm text-text-secondary transition-colors hover:text-accent-strong"
        >
          ← 返回动作库
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">动作不存在</h1>
      </div>
    );
  }

  const gifFileName = exercise.gif_url.split("/").pop();
  const imageFileName = exercise.image.split("/").pop();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      {/* 返回按钮 */}
      <Link
        href="/tools/exercises"
        className="mb-8 inline-flex text-sm text-text-secondary transition-colors hover:text-accent-strong"
      >
        ← 返回动作库
      </Link>

      {/* 标题 */}
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">{exercise.name}</h1>

      {/* GIF 动图 */}
      <div className="mb-8 flex justify-center">
        <div className="h-72 w-72 overflow-hidden rounded-2xl border border-border bg-surface">
          <img
            src={`/exercises/videos/${gifFileName}`}
            alt={exercise.name}
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      {/* 基本信息 */}
      <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="meta-label">分类</p>
          <p className="meta-value">
            {CATEGORY_MAP[exercise.category] || exercise.category}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="meta-label">目标肌群</p>
          <p className="meta-value">{exercise.target}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="meta-label">器材</p>
          <p className="meta-value">{exercise.equipment}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="meta-label">主要肌肉</p>
          <p className="meta-value">{exercise.muscle_group}</p>
        </div>
        {exercise.secondary_muscles &&
          exercise.secondary_muscles.length > 0 && (
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="meta-label">辅助肌肉</p>
              <p className="meta-value">
                {exercise.secondary_muscles.join("、")}
              </p>
            </div>
          )}
      </div>

      {/* 分步教程 */}
      {exercise.instruction_steps &&
        exercise.instruction_steps.length > 0 && (
          <div className="mb-10">
            <h2 className="mb-4 text-lg font-semibold tracking-tight text-text-primary">分步教程</h2>
            <ol className="space-y-3">
              {exercise.instruction_steps.map(
                (step: string, index: number) => (
                  <li key={index} className="flex gap-3">
                    <span className="step-badge">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-sm leading-relaxed text-text-secondary">
                      {step}
                    </p>
                  </li>
                )
              )}
            </ol>
          </div>
        )}

      {/* 缩略图 */}
      <div className="mb-10">
        <h2 className="mb-4 text-lg font-semibold tracking-tight text-text-primary">动作缩略图</h2>
        <img
          src={`/exercises/images/${imageFileName}`}
          alt={`${exercise.name} 缩略图`}
          className="h-48 w-48 rounded-xl border border-border object-cover"
        />
      </div>

      {/* 版权声明 */}
      <div className="border-t border-border pt-8">
        <p className="text-xs text-text-muted">
          数据来源：
          <a
            href="https://github.com/hasaneyldrm/exercises-dataset"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-strong"
          >
            exercises-dataset
          </a>{" "}
          (MIT License)
        </p>
        <p className="mt-1 text-xs text-text-muted">
          © Gym visual —{" "}
          <a
            href="https://gymvisual.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-strong"
          >
            https://gymvisual.com/
          </a>
        </p>
      </div>
    </div>
  );
}
