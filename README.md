# 咪咔 MIKA

交互设计作业（咔咔 World）。

「咪咔 MIKA」是一个移动端 Web Demo：拍下日常饮食，生成健康卡片，再让宠物 MIKA 根据记录成长，获得轻松的健康反馈。

## 本地运行

```bash
npm install
npm run dev
```

默认本地地址是 `http://127.0.0.1:5173/`。

## 打包运行

```bash
npm install
npm run build
npm run preview
```

构建产物会输出到 `dist/`。由于项目使用 React Router，建议用 `npm run preview` 或任意静态服务器运行 `dist/`，不要直接双击打开 `dist/index.html`。

## 当前功能

- 首页展示今日健康评分、MIKA 生成图、宠物形态、状态数值和拍照入口。
- 拍照页支持上传图片，也可以用「模拟拍照」快速跑流程。
- 识别中页面使用 1-2 秒 mock 延迟。
- 结果页展示原图、像素食物图标、分类、热量等级、健康评分、数值影响和反馈。
- 点击「记录并喂给宠物」会更新宠物状态和今日记录，并保存到 localStorage。
- 今日记录次数不限，记录页默认展示早餐、午餐、晚餐。
- 未达到当日能量目标时，会显示“能量不足”。
- 身高、体重数据会根据 BMI 显示瘦、正常、胖三种宠物形态。
- 宠物页已改为宠物广场，包含商店入口、装饰道具和好友宠物 mock 数据。
- 核心宠物图像位于 `public/assets/generated/mika-core.png`。

## 开发文档

- 产品说明：`docs/product-spec.md`
- 开发日志：`docs/development-log.md`
- AI 工作流：`docs/ai-workflow.md`
- 设计系统：`docs/design-system.md`
- Figma 交付说明：`docs/figma-handoff.md`

## Mock 识别

第一版 `src/services/ai.js` 的 `analyzeFood(imageFile)` 会随机返回内置 mock 食物。真实 AI 食物识别后续可以在这个函数里替换。

## OpenAI API Key

不要把真实 Key 写入代码。需要生成像素素材时：

```bash
cp .env.example .env
export OPENAI_API_KEY=your_api_key_here
export OPENAI_IMAGE_MODEL=gpt-image-1.5
npm run generate:pixel-assets
```

如果没有配置 `OPENAI_API_KEY`，脚本会直接提示并退出，不会中断项目。

## 像素素材

占位素材生成：

```bash
npm run generate:placeholder-assets
```

真实素材生成脚本在 `scripts/generate-pixel-assets.js`，输出到 `public/assets/generated/`。

## 后续待办

- 接入真实视觉识别接口。
- 用 GPT Image 生成正式像素食物图标。
- Figma MCP 可用后，将 `docs/figma-handoff.md` 里的页面和组件落到 Figma 文件。
- 增加更细的记录统计。
- 扩展更多 MIKA 动作、皮肤、道具和好友玩法。
