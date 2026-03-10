"use client";

import { Asset, AssetTotals } from "@/types";
import ItemCard from "./ItemCard";

type AssetCardProps = {
  asset: Asset;
  totals: AssetTotals;
  isExpanded: boolean;
  onToggleExpanded: () => void;
  onAddItem: () => void;
  onEditAsset: () => void;
  onDeleteAsset: () => void;
  onEditItem: (itemId: string) => void;
  onDeleteItem: (itemId: string) => void;
};

export default function AssetCard({
  asset,
  totals,
  isExpanded,
  onToggleExpanded,
  onAddItem,
  onEditAsset,
  onDeleteAsset,
  onEditItem,
  onDeleteItem,
}: AssetCardProps) {
  const gain = totals.totalCurrentValue - totals.totalPurchasePrice;
  const gainPercent = totals.totalPurchasePrice > 0 ? (gain / totals.totalPurchasePrice) * 100 : 0;

  const getAssetIcon = () => {
    switch (asset.type) {
      case "gold-coin": return "🪙";
      case "gold-bar": return "🟨";
      case "silver-coin": return "⚪";
      case "silver-bar": return "⬜";
      case "platinum-bar": return "⬛";
      case "jewelry": return "💍";
      case "other": return "📦";
      default: return "📦";
    }
  };

  return (
    <div className="asset-card">
      <div className="asset-card-header">
        <div className="asset-type-badge">
          {getAssetIcon()}
          <span>{asset.type.replace("-", " ").toUpperCase()}</span>
        </div>
        <div className="asset-actions">
          <button className="icon-btn" onClick={onEditAsset} title="Edit Category">
            ✏️
          </button>
          <button className="icon-btn danger" onClick={onDeleteAsset} title="Delete Category">
            🗑️
          </button>
        </div>
      </div>

      <h3 className="asset-name">{asset.name}</h3>
      <div className="asset-purity">Purity: {asset.purity}%</div>

      <div className="asset-summary">
        <div className="summary-row">
          <span className="summary-label">Total Items:</span>
          <span className="summary-value">{totals.quantity}</span>
        </div>
        <div className="summary-row">
          <span className="summary-label">Total Weight:</span>
          <span className="summary-value">{totals.totalWeight.toFixed(3)} oz</span>
        </div>
        <div className="summary-row">
          <span className="summary-label">Total Value:</span>
          <span className="summary-value highlight">${totals.totalCurrentValue.toFixed(2)}</span>
        </div>
        <div className="summary-row gain">
          <span className="summary-label">Total Gain/Loss:</span>
          <span className={`summary-value ${gain >= 0 ? "positive" : "negative"}`}>
            {gain >= 0 ? "+" : ""}${gain.toFixed(2)} ({gainPercent >= 0 ? "+" : ""}{gainPercent.toFixed(2)}%)
          </span>
        </div>
      </div>

      <div className="asset-actions-bar">
        <button className="add-item-btn" onClick={onAddItem}>
          <span>+</span> Add Item
        </button>
        <button className="toggle-items-btn" onClick={onToggleExpanded}>
          {isExpanded ? "Hide" : "Show"} Items ({totals.quantity})
        </button>
      </div>

      {isExpanded && (
        <div className="items-list">
          {asset.items.length === 0 ? (
            <div className="no-items">
              <p>No items yet. Click "Add Item" to start tracking.</p>
            </div>
          ) : (
            asset.items.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onEdit={() => onEditItem(item.id)}
                onDelete={() => onDeleteItem(item.id)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
