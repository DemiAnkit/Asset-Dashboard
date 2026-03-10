"use client";

import { Asset } from "@/types";
import { calculateTotalWeight } from "@/utils/calculations";

type WeightSummaryProps = {
  assets: Asset[];
  goldPrice: number;
  silverPrice: number;
  platinumPrice: number;
};

export default function WeightSummary({ assets, goldPrice, silverPrice, platinumPrice }: WeightSummaryProps) {
  const goldAssets = assets.filter(a => a.type.includes("gold"));
  const silverAssets = assets.filter(a => a.type.includes("silver"));
  const platinumAssets = assets.filter(a => a.type.includes("platinum"));

  const goldWeight = calculateTotalWeight(goldAssets);
  const silverWeight = calculateTotalWeight(silverAssets);
  const platinumWeight = calculateTotalWeight(platinumAssets);

  const hasAnyAssets = goldAssets.length > 0 || silverAssets.length > 0 || platinumAssets.length > 0;

  if (!hasAnyAssets) return null;

  return (
    <div className="weight-summary-panel">
      <h3>📊 Weight by Metal Type</h3>
      <div className="weight-summary-grid">
        {goldAssets.length > 0 && (
          <div className="weight-card gold-weight">
            <div className="weight-icon">🪙</div>
            <div className="weight-details">
              <h4>Gold</h4>
              <div className="weight-value">{goldWeight.toFixed(3)} oz</div>
              <div className="weight-value-alt">{(goldWeight * 31.1035).toFixed(2)} g</div>
              <div className="weight-items">{goldAssets.reduce((sum, a) => sum + a.items.length, 0)} items</div>
              <div className="weight-market-value">${(goldWeight * goldPrice).toFixed(2)}</div>
            </div>
          </div>
        )}
        {silverAssets.length > 0 && (
          <div className="weight-card silver-weight">
            <div className="weight-icon">⚪</div>
            <div className="weight-details">
              <h4>Silver</h4>
              <div className="weight-value">{silverWeight.toFixed(3)} oz</div>
              <div className="weight-value-alt">{(silverWeight * 31.1035).toFixed(2)} g</div>
              <div className="weight-items">{silverAssets.reduce((sum, a) => sum + a.items.length, 0)} items</div>
              <div className="weight-market-value">${(silverWeight * silverPrice).toFixed(2)}</div>
            </div>
          </div>
        )}
        {platinumAssets.length > 0 && (
          <div className="weight-card platinum-weight">
            <div className="weight-icon">⬛</div>
            <div className="weight-details">
              <h4>Platinum</h4>
              <div className="weight-value">{platinumWeight.toFixed(3)} oz</div>
              <div className="weight-value-alt">{(platinumWeight * 31.1035).toFixed(2)} g</div>
              <div className="weight-items">{platinumAssets.reduce((sum, a) => sum + a.items.length, 0)} items</div>
              <div className="weight-market-value">${(platinumWeight * platinumPrice).toFixed(2)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
