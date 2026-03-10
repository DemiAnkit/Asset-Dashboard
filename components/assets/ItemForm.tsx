"use client";

import { AssetItem } from "@/types";

type ItemFormData = Omit<AssetItem, "id" | "currentValue">;

type ItemFormProps = {
  formData: ItemFormData;
  isEditing: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  onChange: (field: keyof ItemFormData, value: any) => void;
};

export default function ItemForm({
  formData,
  isEditing,
  onSubmit,
  onCancel,
  onChange,
}: ItemFormProps) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? "Edit Item" : "Add New Item"}</h2>
          <button className="modal-close" onClick={onCancel}>×</button>
        </div>

        <form onSubmit={onSubmit} className="asset-form">
          <div className="form-row">
            <div className="form-group">
              <label>Weight *</label>
              <input
                type="number"
                required
                step="0.001"
                min="0"
                value={formData.weight}
                onChange={(e) => onChange("weight", parseFloat(e.target.value))}
              />
            </div>

            <div className="form-group">
              <label>Unit *</label>
              <select
                value={formData.weightUnit}
                onChange={(e) => onChange("weightUnit", e.target.value)}
              >
                <option value="oz">Troy Ounces (oz)</option>
                <option value="g">Grams (g)</option>
                <option value="kg">Kilograms (kg)</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Purchase Price ($) *</label>
              <input
                type="number"
                required
                step="0.01"
                min="0"
                value={formData.purchasePrice}
                onChange={(e) => onChange("purchasePrice", parseFloat(e.target.value))}
              />
            </div>

            <div className="form-group">
              <label>Purchase Date *</label>
              <input
                type="date"
                required
                value={formData.purchaseDate}
                onChange={(e) => onChange("purchaseDate", e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Location *</label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => onChange("location", e.target.value)}
              placeholder="e.g., Home Safe, Bank Vault"
            />
          </div>

          <div className="form-group">
            <label>Serial Number</label>
            <input
              type="text"
              value={formData.serialNumber}
              onChange={(e) => onChange("serialNumber", e.target.value)}
              placeholder="Optional"
            />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => onChange("imageUrl", e.target.value)}
              placeholder="https://example.com/image.jpg (optional)"
            />
            {formData.imageUrl && (
              <div className="image-preview">
                <img src={formData.imageUrl} alt="Preview" />
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) => onChange("notes", e.target.value)}
              placeholder="Additional information about this item"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit">
              {isEditing ? "Update Item" : "Add Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
