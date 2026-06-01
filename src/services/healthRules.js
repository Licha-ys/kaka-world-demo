import { getMikaStateConfig, resolveMikaStateFromStatus } from "../data/mikaStates.js";

export const initialCharacterStatus = {
  hunger: 60,
  health: 80,
  energy: 70,
  mood: 75,
  burden: 10,
  level: 1,
  bodyTrend: "均衡",
  mikaState: "default_idle",
  animationClass: "mika-idle",
  visualOverlay: "idle-gloss",
};

export const dailyEnergyTarget = 1800;

export const defaultBodyData = {
  heightCm: 170,
  weightKg: 62,
};

const calorieEnergyMap = {
  低: 250,
  中: 550,
  高: 850,
};

export function clampStat(value) {
  return Math.max(0, Math.min(100, value));
}

export function getBodyTrend(status) {
  if (status.energy < 30) return "活力不足";
  if (status.burden <= 15 && status.health >= 75) return "轻盈";
  if (status.burden <= 35) return "均衡";
  if (status.burden <= 60) return "饱腹";
  return "负担";
}

export function getHealthScoreVisual(score) {
  if (score >= 90) {
    return {
      scoreLevel: "excellent",
      scoreColor: "#3fbf78",
      labelText: "状态很棒",
      optionalBgClass: "score-excellent",
    };
  }
  if (score >= 75) {
    return {
      scoreLevel: "good",
      scoreColor: "#7bcf8e",
      labelText: "比较均衡",
      optionalBgClass: "score-good",
    };
  }
  if (score >= 60) {
    return {
      scoreLevel: "fair",
      scoreColor: "#ffcf5a",
      labelText: "还可以继续调整",
      optionalBgClass: "score-fair",
    };
  }
  if (score >= 40) {
    return {
      scoreLevel: "weak",
      scoreColor: "#ffb06e",
      labelText: "今天有点失衡",
      optionalBgClass: "score-weak",
    };
  }
  return {
    scoreLevel: "attention",
    scoreColor: "#ff7c9d",
    labelText: "需要更关注一下饮食",
    optionalBgClass: "score-attention",
  };
}

export function calculateBodyProfile(bodyData) {
  // BMI only drives the pet's visual form; it is not medical advice or a diagnosis.
  const heightM = Number(bodyData.heightCm) / 100;
  const weightKg = Number(bodyData.weightKg);
  const bmi = heightM > 0 ? weightKg / (heightM * heightM) : 0;
  const roundedBmi = Math.round(bmi * 10) / 10;

  if (roundedBmi > 0 && roundedBmi < 18.5) {
    return { bmi: roundedBmi, form: "slim", label: "瘦" };
  }
  if (roundedBmi >= 24) {
    return { bmi: roundedBmi, form: "chubby", label: "胖" };
  }
  return { bmi: roundedBmi || 0, form: "normal", label: "正常" };
}

export function applyFoodEffects(status, food) {
  const next = {
    ...status,
    hunger: clampStat(status.hunger + food.effects.hunger),
    health: clampStat(status.health + food.effects.health),
    energy: clampStat(status.energy + food.effects.energy),
    mood: clampStat(status.mood + food.effects.mood),
    burden: clampStat(status.burden + food.effects.burden),
  };
  const mikaState = food.mikaState || resolveMikaStateFromStatus(next);
  const stateConfig = getMikaStateConfig(mikaState);
  return {
    ...next,
    bodyTrend: stateConfig.statusText || getBodyTrend(next),
    mikaState,
    animationClass: food.animationClass || stateConfig.animationClass,
    visualOverlay: food.visualOverlay || stateConfig.visualOverlay,
    lastFedAt: new Date().toISOString(),
    lastInteractionAt: new Date().toISOString(),
  };
}

export function calculateTodayHealthScore(items, burden = 10) {
  if (!items.length) return 78;
  const average = items.reduce((sum, item) => sum + item.healthScore, 0) / items.length;
  const burdenPenalty = Math.max(0, Math.round((burden - 20) / 8));
  return clampStat(Math.round(average - burdenPenalty));
}

export function getFoodEnergy(food) {
  if (typeof food.calories === "number") return food.calories;
  return calorieEnergyMap[food.calorieLevel] || 350;
}

export function calculateDailyEnergy(items) {
  return items.reduce((sum, item) => sum + (item.energyValue || getFoodEnergy(item)), 0);
}

export function getCalorieTrend(items) {
  if (!items.length) return "能量不足";
  const totalEnergy = calculateDailyEnergy(items);
  if (totalEnergy < dailyEnergyTarget) return "能量不足";
  const highCount = items.filter((item) => item.calorieLevel === "高").length;
  if (highCount >= 2) return "偏高";
  const lowCount = items.filter((item) => item.calorieLevel === "低").length;
  return lowCount >= items.length / 2 ? "清爽" : "适中";
}

export function getDailySummary(items) {
  const totalEnergy = calculateDailyEnergy(items);
  if (!items.length) return "今天还没有记录饮食，先从一餐开始轻松记录吧。";
  if (totalEnergy < dailyEnergyTarget) {
    return "今天记录的能量还不足，可以继续补充一餐均衡食物。";
  }
  if (items.filter((item) => item.calorieLevel === "高").length >= 2) {
    return "今天高热量食物偏多，可以补充一杯水或一些清爽食物。";
  }
  if (items.some((item) => item.name === "water")) {
    return "今天有补充水分，宠物状态更稳定了。";
  }
  if (items.filter((item) => item.healthGrade === "A").length >= 2) {
    return "今天饮食比较清爽，健康值表现不错。";
  }
  return "今天记录得不错，继续保持轻松的饮食节奏吧。";
}

export function getCharacterAdvice(status) {
  const stateConfig = getMikaStateConfig(resolveMikaStateFromStatus(status));
  if (status.mikaState && stateConfig.feedbackText) return stateConfig.feedbackText;
  if (status.energy < 30) return "今天可以安排一点轻松补能的食物，慢慢恢复状态。";
  if (status.burden > 60) return "身体有些负担，下一次可以选水或清爽食物。";
  if (status.health >= 80 && status.burden <= 25) return "今天状态不错，继续保持均衡饮食吧。";
  return "保持轻松记录就好，下一餐可以选择更均衡的搭配。";
}
