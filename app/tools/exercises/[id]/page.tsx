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
      <div className="max-w-4xl mx-auto px-6 py-20">
        <Link
          href="/tools/exercises"
          className="text-sm text-text-secondary hover:text-text-primary mb-8 inline-block"
        >
          ← 返回动作库
        </Link>
        <h1 className="text-3xl font-bold">动作不存在</h1>
      </div>
    );
  }

  const gifFileName = exercise.gif_url.split("/").pop();
  const imageFileName = exercise.image.split("/").pop();

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* 返回按钮 */}
      <Link
        href="/tools/exercises"
        className="text-sm text-text-secondary hover:text-text-primary mb-8 inline-block"
      >
        ← 返回动作库
      </Link>

      {/* 标题 */}
      <h1 className="text-3xl font-bold mb-6">{exercise.name}</h1>

      {/* GIF 动图 */}
      <div className="mb-8 flex justify-center">
        <div className="w-72 h-72 bg-bg-secondary rounded-lg overflow-hidden">
          <img
            src={`/exercises/videos/${gifFileName}`}
            alt={exercise.name}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* 基本信息 */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        <div className="p-4 border border-border rounded-lg">
          <p className="text-xs text-text-secondary mb-1">分类</p>
          <p className="font-medium">
            {CATEGORY_MAP[exercise.category] || exercise.category}
          </p>
        </div>
        <div className="p-4 border border-border rounded-lg">
          <p className="text-xs text-text-secondary mb-1">目标肌群</p>
          <p className="font-medium">{exercise.target}</p>
        </div>
        <div className="p-4 border border-border rounded-lg">
          <p className="text-xs text-text-secondary mb-1">器材</p>
          <p className="font-medium">{exercise.equipment}</p>
        </div>
        <div className="p-4 border border-border rounded-lg">
          <p className="text-xs text-text-secondary mb-1">主要肌肉</p>
          <p className="font-medium">{exercise.muscle_group}</p>
        </div>
        {exercise.secondary_muscles &&
          exercise.secondary_muscles.length > 0 && (
            <div className="p-4 border border-border rounded-lg">
              <p className="text-xs text-text-secondary mb-1">辅助肌肉</p>
              <p className="font-medium">
                {exercise.secondary_muscles.join("、")}
              </p>
            </div>
          )}
      </div>

      {/* 分步教程 */}
      {exercise.instruction_steps &&
        exercise.instruction_steps.length > 0 && (
          <div className="mb-10">
            <h2 className="text-xl font-semibold mb-4">分步教程</h2>
            <ol className="space-y-3">
              {exercise.instruction_steps.map(
                (step: string, index: number) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                      {index + 1}
                    </span>
                    <p className="text-text-secondary leading-relaxed pt-0.5">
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
        <h2 className="text-xl font-semibold mb-4">动作缩略图</h2>
        <img
          src={`/exercises/images/${imageFileName}`}
          alt={`${exercise.name} 缩略图`}
          className="w-48 h-48 object-cover rounded-lg border border-border"
        />
      </div>

      {/* 版权声明 */}
      <div className="pt-8 border-t border-border">
        <p className="text-xs text-text-secondary">
          数据来源：
          <a
            href="https://github.com/hasaneyldrm/exercises-dataset"
            target="_blank"
            rel="noopener noreferrer"
            className="underline ml-1"
          >
            exercises-dataset
          </a>{" "}
          (MIT License)
        </p>
        <p className="text-xs text-text-secondary mt-1">
          © Gym visual —{" "}
          <a
            href="https://gymvisual.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            https://gymvisual.com/
          </a>
        </p>
      </div>
    </div>
  );
}