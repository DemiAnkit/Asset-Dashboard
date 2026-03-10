"use client";

import { AssetItem } from "@/types";

type ItemCardProps = {
  item: AssetItem;
  onEdit: () => void;
  onDelete: () => void;
};

export default function ItemCard({ item, onEdit, onDelete }: ItemCardProps) {
  const itemGain = item.currentValue - item.purchasePrice;
  const itemGainPercent = (itemGain / item.purchasePrice) * 100;

  return (
    <div className="item-card">
      {item.imageUrl && (
        <div className="item-image">
          <img src={item.imageUrl} alt="Item" />
        </div>
      )}
      <div className="item-header">
        <div className="item-info">
          <span className="item-weight">{item.weight} {item.weightUnit}</span>
          {item.serialNumber && (
            <span className="item-serial">#{item.serialNumber}</span>
          )}
        </div>
        <div className="item-actions">
          <button className="icon-btn-sm" onClick={onEdit} title="Edit Item">
            ✏️
          </button>
          <button className="icon-btn-sm danger" onClick={onDelete} title="Delete Item">
            🗑️
          </button>
        </div>
      </div>
      <div className="item-details">
        <div className="item-detail-row">
          <span>Location:</span>
          <span>{item.location}</span>
        </div>
        <div className="item-detail-row">
          <span>Purchase:</span>
          <span>${item.purchasePrice.toFixed(2)}</span>
        </div>
        <div className="item-detail-row">
          <span>Current:</span>
          <span className="highlight">${item.currentValue.toFixed(2)}</span>
        </div>
        <div className="item-detail-row">
          <span>Gain/Loss:</span>
          <span className={itemGain >= 0 ? "positive" : "negative"}>
            {itemGain >= 0 ? "+" : ""}${itemGain.toFixed(2)} ({itemGainPercent >= 0 ? "+" : ""}{itemGainPercent.toFixed(2)}%)
          </span>
        </div>
        <div className="item-detail-row">
          <span>Date:</span>
          <span>{new Date(item.purchaseDate).toLocaleDateString()}</span>
        </div>
        {item.notes && (
          <div className="item-notes">
            <strong>Notes:</strong> {item.notes}
          </div>
        )}
      </div>
    </div>
  );
}
