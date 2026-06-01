import { useEffect, useMemo, useState } from "react";
import { defaultSkinState, petSkins } from "../data/petSkins.js";
import {
  applyFoodEffects,
  calculateDailyEnergy,
  calculateBodyProfile,
  calculateTodayHealthScore,
  dailyEnergyTarget,
  defaultBodyData,
  getCalorieTrend,
  getDailySummary,
  getFoodEnergy,
  initialCharacterStatus,
} from "./healthRules.js";

const CHARACTER_KEY = "kaka-world-character-status";
const DAILY_RECORD_KEY = "kaka-world-daily-record";
const SKIN_KEY = "kaka-world-pet-skins";
const BODY_DATA_KEY = "kaka-world-body-data";
const mealSlots = ["早餐", "午餐", "晚餐", "零食"];

// All MVP state is intentionally local-only so the demo can be packaged and run offline.
function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function defaultDailyRecord() {
  return {
    date: todayKey(),
    items: [],
    totalHealthScore: 78,
    totalEnergy: 0,
    energyTarget: dailyEnergyTarget,
    calorieTrend: "能量不足",
    mealSlots,
    summary: "今天还没有记录饮食，先从一餐开始轻松记录吧。",
  };
}

function normalizeDailyRecord(record) {
  // Reset daily aggregates when the calendar date changes, but keep the default three meal slots.
  if (!record || record.date !== todayKey()) return defaultDailyRecord();
  const items = record.items || [];
  return {
    ...defaultDailyRecord(),
    ...record,
    items,
    mealSlots,
    totalEnergy: calculateDailyEnergy(items),
    calorieTrend: getCalorieTrend(items),
    summary: getDailySummary(items),
  };
}

function getMealName(date = new Date()) {
  const hour = date.getHours();
  if (hour < 11) return "早餐";
  if (hour < 16) return "午餐";
  if (hour < 21) return "晚餐";
  return "零食";
}

function normalizeSkinState(state) {
  if (!state) return defaultSkinState;
  const validSkinIds = petSkins.map((skin) => skin.id);
  const ownedSkinIds = [...new Set([...(state.ownedSkinIds || []), "classic"])].filter((id) =>
    validSkinIds.includes(id)
  );
  const activeSkinId = ownedSkinIds.includes(state.activeSkinId) ? state.activeSkinId : "classic";
  return { ownedSkinIds, activeSkinId };
}

export function useKakaStore() {
  const [character, setCharacter] = useState(() =>
    readJson(CHARACTER_KEY, initialCharacterStatus)
  );
  const [dailyRecord, setDailyRecord] = useState(() =>
    normalizeDailyRecord(readJson(DAILY_RECORD_KEY, defaultDailyRecord()))
  );
  const [scanDraft, setScanDraft] = useState(null);
  const [latestFood, setLatestFood] = useState(null);
  const [latestChanges, setLatestChanges] = useState(null);
  const [skinState, setSkinState] = useState(() =>
    normalizeSkinState(readJson(SKIN_KEY, defaultSkinState))
  );
  const [bodyData, setBodyData] = useState(() => ({
    ...defaultBodyData,
    ...readJson(BODY_DATA_KEY, defaultBodyData),
  }));

  useEffect(() => {
    localStorage.setItem(CHARACTER_KEY, JSON.stringify(character));
  }, [character]);

  useEffect(() => {
    localStorage.setItem(DAILY_RECORD_KEY, JSON.stringify(dailyRecord));
  }, [dailyRecord]);

  useEffect(() => {
    localStorage.setItem(SKIN_KEY, JSON.stringify(skinState));
  }, [skinState]);

  useEffect(() => {
    localStorage.setItem(BODY_DATA_KEY, JSON.stringify(bodyData));
  }, [bodyData]);

  const bodyProfile = calculateBodyProfile(bodyData);

  function saveScanDraft(draft) {
    setScanDraft(draft);
  }

  function saveLatestFood(food) {
    setLatestFood(food);
  }

  function recordFood(food) {
    // Recording a food updates both the daily log and the pet state in one localStorage-backed transaction.
    const nextCharacter = applyFoodEffects(character, food);
    const changes = food.effects;
    const recordedFood = {
      ...food,
      feedback: food.feedbackText || food.feedback,
      mealName: food.mealName || getMealName(),
      energyValue: food.energyValue || getFoodEnergy(food),
    };
    const nextItems = [recordedFood, ...dailyRecord.items];
    const nextRecord = {
      date: todayKey(),
      items: nextItems,
      totalHealthScore: calculateTodayHealthScore(nextItems, nextCharacter.burden),
      totalEnergy: calculateDailyEnergy(nextItems),
      energyTarget: dailyEnergyTarget,
      calorieTrend: getCalorieTrend(nextItems),
      mealSlots,
      summary: getDailySummary(nextItems),
    };

    setCharacter(nextCharacter);
    setDailyRecord(nextRecord);
    setLatestFood(recordedFood);
    setLatestChanges(changes);
  }

  function buyOrEquipSkin(skinId) {
    setSkinState((current) => {
      const isOwned = current.ownedSkinIds.includes(skinId);
      if (isOwned) return { ...current, activeSkinId: skinId };
      return {
        ownedSkinIds: [...current.ownedSkinIds, skinId],
        activeSkinId: skinId,
      };
    });
  }

  function updateBodyData(nextBodyData) {
    setBodyData((current) => ({
      ...current,
      ...nextBodyData,
    }));
  }

  return useMemo(
    () => ({
      character,
      dailyRecord,
      skinState,
      bodyData,
      bodyProfile,
      scanDraft,
      latestFood,
      latestChanges,
      saveScanDraft,
      saveLatestFood,
      recordFood,
      buyOrEquipSkin,
      updateBodyData,
    }),
    [character, dailyRecord, skinState, bodyData, bodyProfile, scanDraft, latestFood, latestChanges]
  );
}
