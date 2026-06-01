export const mikaStates = {
  default_idle: {
    label: "默认待机",
    statusText: "均衡",
    trigger: "默认状态 / 未记录",
    feedbackText: "MIKA 正在等你一起记录今天的饮食。",
    activePrompts: ["今天吃了什么呀？", "我在等你的下一餐记录。", "一起轻松保持节奏吧。"],
    animationClass: "mika-idle",
    visualOverlay: "idle-gloss",
    assetKey: "mika_idle",
    priority: 1,
    color: "#F6A6C9",
  },
  fresh_light: {
    label: "清爽饮食",
    statusText: "清爽",
    trigger: "水果 / 沙拉 / 轻食 / 低负担食物",
    feedbackText: "今天吃得很清爽，MIKA 轻盈起来啦！",
    activePrompts: ["今天状态真清爽！", "轻轻的，好舒服。", "下一餐也可以这样轻盈。"],
    animationClass: "mika-fresh",
    visualOverlay: "fresh-glow",
    assetKey: "mika_fresh",
    priority: 4,
    color: "#7BCF8E",
  },
  hydrated: {
    label: "喝水充足",
    statusText: "水润",
    trigger: "矿泉水 / 茶 / 水果水 / 补水饮品",
    feedbackText: "补水成功，MIKA 看起来水润润的！",
    activePrompts: ["记得继续补水哦。", "水光闪了一下。", "身体水润润的。"],
    animationClass: "mika-hydrated",
    visualOverlay: "water-gloss",
    assetKey: "mika_hydrated",
    priority: 4,
    color: "#8BD8FF",
  },
  heavy_load: {
    label: "高热量偏多",
    statusText: "有点负担",
    trigger: "奶茶 / 炸物 / 甜品 / 高糖高油食物",
    feedbackText: "今天有点满足，不过负担也变重了一些哦。",
    activePrompts: ["今天有点饱饱的。", "下一餐来点清爽的吧。", "我慢慢消化一下。"],
    animationClass: "mika-heavy",
    visualOverlay: "orange-load",
    assetKey: "mika_heavy",
    priority: 5,
    color: "#FFB06E",
  },
  good_mood: {
    label: "心情好",
    statusText: "开心发光",
    trigger: "均衡饮食 / 喜欢的食物 / 记录成功",
    feedbackText: "好心情满满，MIKA 今天很开心！",
    activePrompts: ["我今天超开心！", "好心情满满。", "再记录一餐也不错。"],
    animationClass: "mika-happy",
    visualOverlay: "star-glow",
    assetKey: "mika_happy",
    priority: 3,
    color: "#FFCF5A",
  },
  low_energy: {
    label: "精力低",
    statusText: "活力不足",
    trigger: "长时间未记录 / 总能量偏低 / 饮食不足",
    feedbackText: "MIKA 有点没精神了，要不要补充点能量？",
    activePrompts: ["有点没力气了……", "要不要补充点能量？", "我想慢慢恢复一下。"],
    animationClass: "mika-tired",
    visualOverlay: "dim-layer",
    assetKey: "mika_tired",
    priority: 5,
    color: "#A9A7C7",
  },
};

export function resolveMikaStateFromStatus(status) {
  if (status.mikaState && mikaStates[status.mikaState]) return status.mikaState;
  if (status.energy < 30) return "low_energy";
  if (status.burden >= 58) return "heavy_load";
  if (status.mood >= 84) return "good_mood";
  if (status.health >= 78 && status.burden <= 24) return "fresh_light";
  return "default_idle";
}

export function getMikaStateConfig(stateId) {
  return mikaStates[stateId] || mikaStates.default_idle;
}
