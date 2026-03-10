"use client";

import { Asset } from "@/types";
import { getAssetTotals } from "@/utils/calculations";

type PortfolioSummaryProps = {
  assets: Asset[];
};

export default function PortfolioSummary({ assets }: PortfolioSummaryProps) {
  const totalCurrentValue = assets.reduce((sum, asset) => sum + getAssetTotals(asset).totalCurrentValue, 0);
  const totalPurchasePrice = assets.reduce((sum, asset) => sum + getAssetTotals(asset).totalPurchasePrice, 0);
  const totalGain = totalCurrentValue - totalPurchasePrice;
  const totalGainPercent = totalPurchasePrice > 0 ? (totalGain / totalPurchasePrice) * 100 : 0;
  const totalItems = assets.reduce((sum, asset) => sum + asset.items.length, 0);
  const avgItemValue = totalItems > 0 ? totalCurrentValue / totalItems : 0;

  return (
    <div className="portfolio-summary">
      <div className="portfolio-card">
        <div className="portfolio-header">
          <span className="portfolio-icon">💼</span>
          <h3>Total Portfolio Value</h3>
        </div>
        <div className="portfolio-value">
          ${totalCurrentValue.toFixed(2)}
        </div>
        <div className={`portfolio-change ${totalGain >= 0 ? "positive" : "negative"}`}>
          {totalGain >= 0 ? "↑" : "↓"}
          ${Math.abs(totalGain).toFixed(2)}
          ({totalGainPercent >= 0 ? "+" : ""}{totalGainPercent.toFixed(2)}%)
        </div>
      </div>

      <div className="portfolio-stats-grid">
        <div className="portfolio-stat">
          <span className="stat-label">Total Items</span>
          <span className="stat-number">{totalItems}</span>
        </div>
        <div className="portfolio-stat">
          <span className="stat-label">Total Investment</span>
          <span className="stat-number">${totalPurchasePrice.toFixed(2)}</span>
        </div>
        <div className="portfolio-stat">
          <span className="stat-label">Asset Categories</span>
          <span className="stat-number">{assets.length}</span>
        </div>
        <div className="portfolio-stat">
          <span className="stat-label">Avg. Item Value</span>
          <span className="stat-number">${avgItemValue.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
