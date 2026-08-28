const fs = require("fs");
const path = require("path");

const raw = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../temp-exercises/data/exercises.json"), "utf8")
);

const processed = raw.map((item) => ({
  id: item.id,
  name: item.name,
  category: item.category,
  body_part: item.body_part,
  equipment: item.equipment,
  target: item.target,
  muscle_group: item.muscle_group,
  secondary_muscles: item.secondary_muscles || [],
  instruction_steps: item.instruction_steps?.zh || [],
  image: item.image,
  gif_url: item.gif_url,
}));

const outputDir = path.join(__dirname, "../src/data");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(
  path.join(outputDir, "exercises.json"),
  JSON.stringify(processed, null, 2)
);

console.log(`处理完成，共 ${processed.length} 个动作`);

// 统计所有分类
const categories = [...new Set(processed.map((e) => e.category))];
console.log("分类列表:", categories);