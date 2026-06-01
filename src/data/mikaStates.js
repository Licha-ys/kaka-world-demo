export const mikaStates = {
  default_idle: {
    label: "默认待机",
    statusText: "均衡",
    trigger: "默认状态 / 未记录",
    feedbackText: "MIKA 正在等你一起记录今天的饮食。",
    animationClass: "mika-idle",
    visualOverlay: "idle-gloss",
    color: "#F6A6C9",
  },
  fresh_light: {
    label: "清爽饮食",
    statusText: "清爽",
    trigger: "水果 / 沙拉 / 轻食 / 低负担食物",
    feedbackText: "今天吃得很清爽，MIKA 轻盈起来啦！",
    animationClass: "mika-fresh",
    visualOverlay: "fresh-glow",
    color: "#7BCF8E",
  },
  hydrated: {
    label: "喝水充足",
    statusText: "水润",
    trigger: "矿泉水 / 茶 / 水果水 / 补水饮品",
    feedbackText: "补水成功，MIKA 看起来水润润的！",
    animationClass: "mika-hydrated",
    visualOverlay: "water-gloss",
    color: "#8BD8FF",
  },
  heavy_load: {
    label: "高热量偏多",
    statusText: "有点负担",
    trigger: "奶茶 / 炸物 / 甜品 / 高糖高油食物",
    feedbackText: "今天有点满足，不过负担也变重了一些哦。",
    animationClass: "mika-heavy",
    visualOverlay: "orange-load",
    color: "#FFB06E",
  },
  good_mood: {
    label: "心情好",
    statusText: "开心发光",
    trigger: "均衡饮食 / 喜欢的食物 / 记录成功",
    feedbackText: "好心情满满，MIKA 今天很开心！",
    animationClass: "mika-happy",
    visualOverlay: "star-glow",
    color: "#FFCF5A",
  },
  low_energy: {
    label: "精力低",
    statusText: "活力不足",
    trigger: "长时间未记录 / 总能量偏低 / 饮食不足",
    feedbackText: "MIKA 有点没精神了，要不要补充点能量？",
    animationClass: "mika-tired",
    visualOverlay: "dim-layer",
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
