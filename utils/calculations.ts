// Utility functions for asset calculations

import { Asset, AssetItem, AssetType, AssetTotals } from "@/types";

/**
 * Calculate the current value of an individual item based on market prices
 */
export const calculateItemCurrentValue = (
  item: Omit<AssetItem, "id" | "currentValue">,
  assetType: AssetType,
  purity: number,
  goldPrice: number,
  silverPrice: number,
  platinumPrice: number
): number => {
  const weightInOz =
    item.weightUnit === "oz"
      ? item.weight
      : item.weightUnit === "g"
      ? item.weight / 31.1035
      : item.weight * 35.274; // kg to oz

  let pricePerOz = 0;
  if (assetType.includes("gold")) {
    pricePerOz = goldPrice;
  } else if (assetType.includes("silver")) {
    pricePerOz = silverPrice;
  } else if (assetType.includes("platinum")) {
    pricePerOz = platinumPrice;
  } else {
    return item.purchasePrice; // For jewelry and other
  }

  return weightInOz * pricePerOz * (purity / 100);
};

/**
 * Get totals for an asset (quantity, prices, weight)
 */
export const getAssetTotals = (asset: Asset): AssetTotals => {
  const quantity = asset.items.length;
  const totalPurchasePrice = asset.items.reduce(
    (sum, item) => sum + item.purchasePrice,
    0
  );
  const totalCurrentValue = asset.items.reduce(
    (sum, item) => sum + item.currentValue,
    0
  );
  const totalWeight = asset.items.reduce((sum, item) => {
    const weightInOz =
      item.weightUnit === "oz"
        ? item.weight
        : item.weightUnit === "g"
        ? item.weight / 31.1035
        : item.weight * 35.274;
    return sum + weightInOz;
  }, 0);

  return { quantity, totalPurchasePrice, totalCurrentValue, totalWeight };
};

/**
 * Calculate total weight for a list of assets
 */
export const calculateTotalWeight = (assetList: Asset[]): number => {
  return assetList.reduce((sum, asset) => {
    return sum + getAssetTotals(asset).totalWeight;
  }, 0);
};
