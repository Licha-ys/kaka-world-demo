# 咔咔 World / 咪咔 MIKA Figma Handoff

当前 Figma 插件未提供可用的 `planKey` / 目标文件上下文，无法直接创建新 Figma 文件。本文件作为 Figma 同步蓝图：拿到 Figma 文件链接后，可按此结构快速创建设计系统、移动端页面和 16:9 展示稿。

## 00 Cover / 封面

- 标题：咔咔 World
- 副标题：轻量化游戏化健康记录 App
- 主视觉：MIKA 粉蓝果冻宠物 + 相机
- 关键词：饮食记录、像素健康卡、电子宠物陪伴、轻量健康反馈

## 01 Design System / 设计系统

### Color Tokens

| Token | Hex | Usage |
| --- | --- | --- |
| MIKA Pink | `#F6A6C9` | 角色外层、渐变起点、主按钮 |
| MIKA Blue | `#8BD8FF` | 角色内层、水感状态、渐变中段 |
| Soft Purple | `#BFA7FF` | 辅助强调、识别中状态 |
| Health Green | `#7BCF8E` | 清爽饮食、健康正向反馈 |
| Energy Yellow | `#FFCF5A` | 好心情、能量、星糖 |
| Light Cream | `#FFF7E8` | 柔和背景、提示区域 |
| Card White | `#FFFFFF` | 卡片、导航、弹层 |
| Text Dark | `#342B3A` | 主要文字 |
| Text Soft | `#7B7180` | 说明文字 |

### Mika State Tokens

| State | Color | CSS Class | Overlay | Trigger |
| --- | --- | --- | --- | --- |
| default_idle | `#F6A6C9` | `.mika-idle` | `idle-gloss` | 默认待机 |
| fresh_light | `#7BCF8E` | `.mika-fresh` | `fresh-glow` | 水果、沙拉、轻食 |
| hydrated | `#8BD8FF` | `.mika-hydrated` | `water-gloss` | 水、茶、补水饮品 |
| heavy_load | `#FFB06E` | `.mika-heavy` | `orange-load` | 奶茶、炸物、高热量 |
| good_mood | `#FFCF5A` | `.mika-happy` | `star-glow` | 均衡饮食、积极反馈 |
| low_energy | `#A9A7C7` | `.mika-tired` | `dim-layer` | 能量不足、精力低 |

### Radius

- 大卡片：`28px - 32px`
- 普通卡片：`22px - 24px`
- 食物卡片：`24px`
- 按钮、小标签：`999px`

### Shadow

- `card-shadow`: `0 12px 30px rgba(105, 88, 130, 0.12)`
- `soft-shadow`: `0 8px 20px rgba(105, 88, 130, 0.10)`
- `glow-shadow`: `0 0 24px rgba(139, 216, 255, 0.35)`

### Typography

- Page Title：`24px - 28px / Bold`
- Section Title：`16px - 18px / Bold`
- Body：`13px - 15px`
- Caption：`11px - 12px`
- Score Number：`32px - 44px / Bold`

## 02 Components / 组件库

Figma 组件命名与代码组件保持一致：

- `AppShell`：手机容器、浅色渐变背景、安全边距、底部导航。
- `BottomNav`：3 个入口：首页 / 拍照 / 记录。
- `PrimaryButton`：粉蓝渐变大按钮，用于「拍照记录饮食」「记录并喂给 MIKA」。
- `SecondaryButton`：浅底描边按钮，用于「重新识别」「继续拍照」。
- `MikaCard`：对应 `CharacterPanel`，包含 MIKA 图、反馈气泡、状态覆盖层。
- `MikaStateOverlay`：fresh / hydrated / heavy / happy / tired 状态覆盖。
- `StatusPill / StatusCard`：饥饿、健康、精力、心情、负担。
- `FoodResultCard`：原图、像素图标、名称、分类、热量、评分、状态影响。
- `HealthBadge`：A / B / C 健康评分。
- `CalorieTag`：低 / 中 / 高热量。
- `FeedbackBubble`：MIKA 反馈和建议。
- `DailyLogItem`：时间、餐别、食物名称、热量、健康等级、像素图标。
- `PixelFoodIcon`：像素食物图标容器。

## 03 Mobile Screens / 移动端页面

统一 Frame：`390 × 844` 或 `393 × 852`。

1. `Home / 首页`
   - 顶部：咔咔 World + 文案
   - 今日概览：评分、能量、记录数
   - MIKA 主卡：大图、状态、反馈气泡、查看 MIKA 入口
   - 五项状态
   - 主按钮：拍照记录饮食

2. `Scan / 拍照识别页`
   - 大扫描框
   - 上传图片按钮
   - 模拟拍照按钮
   - 今日可无限记录提示
   - MIKA 小助手气泡

3. `Analyzing / 识别中页`
   - 上传图预览
   - MIKA 思考状态
   - loading dots
   - 进度条
   - 三步：识别类别 / 分析热量 / 生成像素食物卡

4. `Result / 识别结果页`
   - 现实食物图
   - 像素食物卡
   - 食物名称、分类、热量
   - 热量等级、健康评分
   - 状态影响标签
   - MIKA 反馈语
   - 主按钮：记录并喂给 MIKA
   - 次按钮：重新识别

5. `Success / 记录成功页`
   - 成功反馈卡
   - MIKA 状态变化展示
   - 本次数值变化
   - 查看今日记录 / 继续拍照

6. `Log / 今日记录页`
   - 今日评分、总能量、记录数
   - 餐别时间线：早餐 / 午餐 / 晚餐 / 零食
   - DailyLogItem 卡片
   - MIKA 今日总结
   - 简短建议

7. `Mika Detail / MIKA 状态详情页`
   - MIKA 大图
   - 当前状态
   - 五项数值条
   - 状态说明
   - 皮肤 / 道具 / 好友入口

8. `Plaza / 宠物广场二级页`
   - 装饰与道具 mock
   - 好友宠物 mock
   - 不进入底部导航

9. `Shop / 宠物商店二级页`
   - 皮肤列表
   - 已拥有 / 使用中 / 购买状态

## 04 Mika States / MIKA 状态反馈

每个状态建立一个竖屏卡片和一张 16:9 说明区。

| State | Visual | Motion | Copy |
| --- | --- | --- | --- |
| default_idle | 正常透明度、柔和高光 | `gentleFloat` | MIKA 正在等你一起记录今天的饮食。 |
| fresh_light | 薄荷绿透明覆盖 | `freshGlow + lightBounce` | 今天吃得很清爽，MIKA 轻盈起来啦！ |
| hydrated | 浅蓝水感光泽 | `waterShimmer + softSway` | 补水成功，MIKA 看起来水润润的！ |
| heavy_load | 暖橙负担层、略下沉 | `heavySink` | 今天有点满足，不过负担也变重了一些哦。 |
| good_mood | 内部发光、星点粒子 | `happyJump + starBurst` | 好心情满满，MIKA 今天很开心！ |
| low_energy | 低饱和灰蓝、变暗 | `dimPulse + slowDroop` | MIKA 有点没精神了，要不要补充点能量？ |

## 05 User Flow / 用户流程

```mermaid
flowchart LR
  A["Home: 查看 MIKA 与今日状态"] --> B["Scan: 上传 / 模拟拍照"]
  B --> C["Analyzing: mock AI 识别"]
  C --> D["Result: 像素健康卡"]
  D --> E["Success: 记录并喂给 MIKA"]
  E --> F["Log: 今日记录更新"]
  A --> G["Mika Detail: 二级状态页"]
  G --> H["Plaza / Shop: mock 装扮与社交"]
```

## 06 Presentation Frames / 16:9 展示页

统一比例：`1920 × 1080` 或 `1600 × 900`。

1. 项目概述页
2. 核心流程页
3. 首页展示页
4. 拍照识别流程页
5. 食物卡片展示页
6. MIKA 状态反馈页
7. 记录页展示页
8. 宠物广场展示页

## 代码同步位置

- Tokens：`src/styles/tokens.css`
- 全局 UI：`src/styles/global.css`
- MIKA 状态配置：`src/data/mikaStates.js`
- 食物状态映射：`src/data/mockFoods.js`
- MIKA 组件：`src/components/CharacterPanel.jsx`
- 核心流程：`src/pages/Home.jsx`、`Scan.jsx`、`Analyzing.jsx`、`Result.jsx`、`Success.jsx`、`Log.jsx`
