import { getRandomMockFood } from "../data/mockFoods.js";
import { localPixelAssetMap } from "../data/assetMap.js";
import { getFoodEnergy } from "./healthRules.js";

export async function analyzeFood(imageFile) {
  // Mock boundary: replace this function with a real vision API call when connecting production AI.
  const food = getRandomMockFood(imageFile);
  return {
    ...food,
    id: `${food.id}-${Date.now()}`,
    energyValue: getFoodEnergy(food),
    createdAt: new Date().toISOString(),
  };
}

export async function generatePixelItem(foodInfo) {
  // Asset boundary: today this maps food names to local PNGs; later it can call image generation.
  return localPixelAssetMap[foodInfo.name] || `${import.meta.env.BASE_URL}assets/generated/placeholder-food.png`;
}
