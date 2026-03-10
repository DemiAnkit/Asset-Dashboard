"use client";

import { AssetType } from "@/types";

type AssetFormProps = {
  formData: {
    name: string;
    type: AssetType;
    purity: number;
  };
  isEditing: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  onChange: (field: string, value: any) => void;
};

export default function AssetForm({
  formData,
  isEditing,
  onSubmit,
  onCancel,
  onChange,
}: AssetFormProps) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? "Edit Asset Category" : "Add New Asset Category"}</h2>
          <button className="modal-close" onClick={onCancel}>×</button>
        </div>

        <form onSubmit={onSubmit} className="asset-form">
          <div className="form-group">
            <label>Asset Category Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => onChange("name", e.target.value)}
              placeholder="e.g., American Gold Eagle, PAMP Gold Bars"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Type *</label>
              <select
                value={formData.type}
                onChange={(e) => onChange("type", e.target.value)}
              >
                <option value="gold-coin">Gold Coin</option>
                <option value="gold-bar">Gold Bar</option>
                <option value="silver-coin">Silver Coin</option>
                <option value="silver-bar">Silver Bar</option>
                <option value="platinum-bar">Platinum Bar</option>
                <option value="jewelry">Jewelry</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Purity (%) *</label>
              <input
                type="number"
                required
                step="0.01"
                min="0"
                max="100"
                value={formData.purity}
                onChange={(e) => onChange("purity", parseFloat(e.target.value))}
              />
            </div>
          </div>

          <div className="form-info">
            <p>💡 After creating this category, you can add individual items to it.</p>
          </div>

          <div className="modal-actions">
            <button type="button" className="secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit">
              {isEditing ? "Update Category" : "Create Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
