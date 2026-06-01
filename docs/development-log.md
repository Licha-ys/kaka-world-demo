# 咪咔 MIKA 开发日志

更新时间：2026-06-01

## 项目状态

- 项目类型：React + Vite 移动端 Web Demo。
- 当前定位：轻量游戏化饮食记录 App，核心宠物为 `咪咔 MIKA`。
- 本地预览地址：`http://127.0.0.1:5173/`。
- 数据方式：全部使用 mock 数据和 `localStorage`，不依赖真实后端。

## 已完成内容

### 1. 基础应用

- 初始化 React/Vite 项目结构。
- 建立移动端手机容器，桌面端居中预览。
- 配置底部导航：首页、记录、宠物。
- 完成路由：`/`、`/scan`、`/analyzing`、`/result`、`/success`、`/log`、`/character`、`/pet-shop`。

### 2. 饮食记录闭环

- 拍照页支持上传图片和模拟拍照。
- `analyzeFood(imageFile)` 使用 mock 食物结果跑通识别流程。
- 结果页展示食物、健康评分、热量等级和状态影响。
- 点击记录后更新今日记录、宠物状态和成功页反馈。
- 今日记录次数不限，默认保留早餐、午餐、晚餐三个展示槽位。
- 未满足每日热量目标时显示“能量不足”。

### 3. 宠物与身体数据

- 首页聚焦展示 MIKA 的形态、等级、状态和五项属性指数。
- 身高体重保存在 `localStorage`，用于计算 BMI。
- BMI 只用于驱动宠物形态展示：瘦、正常、胖，不作为医疗建议。
- 宠物状态数值统一使用 0-100 clamp，避免数值越界。

### 4. MIKA 美术升级

- 根据用户提供的角色设定图，调用生图模型生成核心宠物图。
- 生成图处理为透明 PNG：`public/assets/generated/mika-core.png`。
- `CharacterPanel` 优先展示生成图，图片失败时回退到 CSS 宠物。
- App 视觉统一为粉蓝透明、软萌高光、玻璃质感风格。

### 5. 宠物广场

- `/character` 从重复状态页改为“宠物广场”。
- 增加商店入口、皮肤、道具、好友快捷入口。
- 增加装饰与道具 mock 数据。
- 增加好友宠物列表，可查看其他宠物形象和健康/心情数据。

## 关键文件说明

- `src/components/CharacterPanel.jsx`：MIKA 宠物展示组件，接入生成图并保留 CSS 兜底。
- `src/services/ai.js`：AI/mock 边界，后续真实视觉识别从这里替换。
- `src/services/storage.js`：localStorage 状态管理，负责宠物、记录、皮肤、身体数据。
- `src/services/healthRules.js`：健康评分、热量趋势、BMI 形态、宠物状态规则。
- `src/pages/Home.jsx`：首页状态仪表盘。
- `src/pages/Character.jsx`：宠物广场，承载商店/社交玩法。
- `src/data/petSocial.js`：宠物广场的装饰道具和好友 mock 数据。
- `public/assets/generated/mika-core.png`：当前核心宠物图像资产。

## 本地运行

```bash
npm install
npm run dev
```

构建生产文件：

```bash
npm run build
npm run preview
```

## 当前限制

- 食物识别仍是 mock，不是真实 AI 识别。
- 宠物商店和好友系统是前端 mock，没有支付、账号或服务端数据。
- 生成图已接入为静态 PNG，暂未实现多动作动画序列。
- React Router 使用 Web 路由，生产预览建议使用 `npm run preview` 或静态服务器运行 `dist`。

## 后续建议

- 接入真实视觉识别和营养估算。
- 为 MIKA 生成多状态动作：待机、开心、吃饭、疲惫、换装。
- 给宠物广场增加好友详情页和装饰装备状态。
- 将皮肤、道具和好友数据迁移到后端。
- 增加移动端真机测试和更多尺寸适配。
