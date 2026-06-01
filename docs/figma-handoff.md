# Figma Handoff

当前环境未暴露可调用的 Figma MCP 工具，因此先用本文档交付设计结构。后续 Figma 可用时，按本文档创建文件。

## 页面结构

- `00 Cover / 封面`
- `01 Design System / 设计规范`
- `02 UI Components / 组件库`
- `03 App Screens / 应用界面`
- `04 User Flow / 用户流程`
- `05 AI Workflow / AI 工作流`

## Frame

统一尺寸：`402 × 874`，对应 iPhone 17 标准机型的 3x CSS 设计视口。

- `Home / 首页`
- `Scan / 拍照上传页`
- `Analyzing / 识别中`
- `Result / 食物卡片结果页`
- `Success / 记录成功页`
- `Log / 今日记录页`
- `Pet / 宠物状态页`
- `Pet Shop / 宠物商店页`

## 组件

- BottomNav：仅保留首页、记录、宠物；拍照上传作为首页按钮进入的二级页面。
- PrimaryButton
- SecondaryButton
- StatusBar
- FoodCard
- HealthBadge
- CalorieTag
- CharacterPanel
- ScanFrame
- DailyLogItem
- Toast / Feedback
- PixelIconContainer
- StatCard
- PageHeader
- MealRecordCard

## 布局说明

所有页面使用手机竖屏容器。背景按页面区分纯色主色，避免渐变；内容使用粗黑描边、硬投影和漫画分镜式卡片。底部导航固定在底部，仅承载一级模块；拍照上传和宠物商店作为二级流程。首页顶部右侧放置用户头像，首页宠物区域作为主视觉，状态数据以图标化小卡展示。

## 开发对接

Figma 中的颜色、圆角、阴影和间距应对应 `src/styles/tokens.css`。组件命名与 `src/components/` 保持一致，方便设计和开发继续协作。
