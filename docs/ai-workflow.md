# AI 工作流

## Demo 流程

1. 用户上传或模拟拍摄食物图片。
2. 前端保存原图预览。
3. `analyzeFood(imageFile)` 返回 mock 食物数据。
4. `generatePixelItem(foodInfo)` 返回本地像素素材路径。
5. 前端生成食物卡片。
6. 用户点击「记录并喂给宠物」，系统按当前时间归入早餐、午餐或晚餐。
7. 规则系统更新宠物数值、体态趋势、今日评分、能量状态和总结。
8. localStorage 保存宠物状态和今日记录。

## 后续真实接口

- `analyzeFood(imageFile)` 替换为 OpenAI 视觉模型调用。
- `generatePixelItem(foodInfo)` 先查本地素材，没有素材时调用 GPT Image。
- 真实接口只负责识别和生成素材，健康评分仍由前端规则保持可控。

## 数据安全

API Key 只从环境变量读取，不写入仓库。前端 Demo 不直接暴露真实 Key。
