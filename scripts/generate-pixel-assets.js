import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputDir = join(process.cwd(), "public", "assets", "generated");
const apiKey = process.env.OPENAI_API_KEY;
const imageModel = process.env.OPENAI_IMAGE_MODEL || "gpt-image-1.5";

const foods = [
  ["矿泉水", "water"],
  ["苹果", "apple"],
  ["面包", "bread"],
  ["咖啡", "coffee"],
  ["奶茶", "milk-tea"],
  ["汉堡", "burger"],
  ["薯片", "chips"],
  ["沙拉", "salad"],
  ["鸡蛋", "egg"],
];

function buildPrompt(foodName) {
  return [
    "生成一个手机游戏道具图标，像素风，单个物品居中，透明背景或纯白背景。",
    `物品名称：${foodName}`,
    "视觉风格：温馨治愈、轻量休闲手游、可爱像素风。",
    "要求：轮廓清晰，颜色干净，轻微阴影，适合作为健康记录应用中的食物卡片图标，128x128 或 256x256 均可使用。",
    "禁止：文字、水印、复杂背景、多个物体、真实照片风、过度写实、模糊、裁切。",
  ].join("\n");
}

if (!apiKey) {
  console.log("OPENAI_API_KEY is not configured. Copy .env.example to .env and export the key before running this script.");
  process.exit(0);
}

await mkdir(outputDir, { recursive: true });

for (const [foodName, slug] of foods) {
  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: imageModel,
      prompt: buildPrompt(foodName),
      size: "1024x1024",
      background: "transparent",
      output_format: "png",
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to generate ${foodName}: ${error}`);
  }

  const payload = await response.json();
  const base64 = payload.data?.[0]?.b64_json;
  if (!base64) throw new Error(`No image returned for ${foodName}`);
  await writeFile(join(outputDir, `pixel-${slug}.png`), Buffer.from(base64, "base64"));
  console.log(`Generated pixel-${slug}.png`);
}
