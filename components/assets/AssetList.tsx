"use client";

import { Asset } from "@/types";
import { getAssetTotals } from "@/utils/calculations";
import AssetCard from "./AssetCard";

type AssetListProps = {
  assets: Asset[];
  expandedAssets: Set<string>;
  onToggleExpanded: (assetId: string) => void;
  onAddItem: (assetId: string) => void;
  onEditAsset: (asset: Asset) => void;
  onDeleteAsset: (assetId: string) => void;
  onEditItem: (assetId: string, itemId: string) => void;
  onDeleteItem: (assetId: string, itemId: string) => void;
  onExportJSON: () => void;
  onExportCSV: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onAddAsset: () => void;
};

export default function AssetList({
  assets,
  expandedAssets,
  onToggleExpanded,
  onAddItem,
  onEditAsset,
  onDeleteAsset,
  onEditItem,
  onDeleteItem,
  onExportJSON,
  onExportCSV,
  onImport,
  onAddAsset,
}: AssetListProps) {
  return (
    <div className="panel">
      <div className="panel-header-actions">
        <h2>Your Assets</h2>
        <div className="header-actions-group">
          <div className="import-export-buttons">
            <label className="import-btn" title="Import assets from JSON">
              📥 Import
              <input
                type="file"
                accept=".json"
                onChange={onImport}
                style={{ display: 'none' }}
              />
            </label>
            <button onClick={onExportJSON} className="export-btn" title="Export as JSON">
              📤 JSON
            </button>
            <button onClick={onExportCSV} className="export-btn" title="Export as CSV">
              📊 CSV
            </button>
          </div>
          <button onClick={onAddAsset} className="add-asset-btn">
            <span>+</span> Add Asset
          </button>
        </div>
      </div>

      {assets.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📦</span>
          <h3>No assets tracked yet</h3>
          <p>Start tracking your precious metal investments</p>
          <button onClick={onAddAsset}>Add Your First Asset Category</button>
        </div>
      ) : (
        <div className="asset-grid">
          {assets.map((asset) => {
            const totals = getAssetTotals(asset);
            const isExpanded = expandedAssets.has(asset.id);

            return (
              <AssetCard
                key={asset.id}
                asset={asset}
                totals={totals}
                isExpanded={isExpanded}
                onToggleExpanded={() => onToggleExpanded(asset.id)}
                onAddItem={() => onAddItem(asset.id)}
                onEditAsset={() => onEditAsset(asset)}
                onDeleteAsset={() => onDeleteAsset(asset.id)}
                onEditItem={(itemId) => onEditItem(asset.id, itemId)}
                onDeleteItem={(itemId) => onDeleteItem(asset.id, itemId)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
