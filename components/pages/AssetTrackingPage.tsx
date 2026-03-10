"use client";

import { useAssets } from "@/hooks/useAssets";
import PortfolioSummary from "../assets/PortfolioSummary";
import WeightSummary from "../assets/WeightSummary";
import AssetList from "../assets/AssetList";
import AssetForm from "../assets/AssetForm";
import ItemForm from "../assets/ItemForm";

type AssetTrackingPageProps = {
  goldPrice: number;
  silverPrice: number;
  platinumPrice: number;
  showToast: (message: string, type?: "success" | "error") => void;
};

export default function AssetTrackingPage({
  goldPrice,
  silverPrice,
  platinumPrice,
  showToast,
}: AssetTrackingPageProps) {
  const {
    assets,
    showAssetForm,
    editingAsset,
    showItemForm,
    editingItem,
    expandedAssets,
    assetForm,
    itemForm,
    setAssetForm,
    setItemForm,
    handleAddAsset,
    openAddAssetForm,
    handleEditAsset,
    handleUpdateAsset,
    handleDeleteAsset,
    handleAddItem,
    handleEditItem,
    handleUpdateItem,
    handleDeleteItem,
    toggleAssetExpanded,
    openAddItemForm,
    cancelAssetForm,
    cancelItemForm,
    exportAssets,
    exportAsCSV,
    importAssets,
  } = useAssets(goldPrice, silverPrice, platinumPrice);

  const onAddAsset = (e: React.FormEvent) => {
    const message = handleAddAsset(e);
    showToast(message);
  };

  const onUpdateAsset = (e: React.FormEvent) => {
    const message = handleUpdateAsset(e);
    showToast(message);
  };

  const onDeleteAsset = (assetId: string) => {
    const message = handleDeleteAsset(assetId);
    showToast(message);
  };

  const onAddItem = (e: React.FormEvent) => {
    const message = handleAddItem(e);
    showToast(message);
  };

  const onUpdateItem = (e: React.FormEvent) => {
    const message = handleUpdateItem(e);
    showToast(message);
  };

  const onDeleteItem = (assetId: string, itemId: string) => {
    const message = handleDeleteItem(assetId, itemId);
    showToast(message);
  };

  const onExportJSON = () => {
    const message = exportAssets();
    showToast(message);
  };

  const onExportCSV = () => {
    const message = exportAsCSV();
    showToast(message);
  };

  const onEditItem = (assetId: string, itemId: string) => {
    const asset = assets.find(a => a.id === assetId);
    const item = asset?.items.find(i => i.id === itemId);
    if (asset && item) {
      handleEditItem(assetId, item);
    }
  };

  return (
    <section className="content-section">
      <PortfolioSummary assets={assets} />
      
      <WeightSummary
        assets={assets}
        goldPrice={goldPrice}
        silverPrice={silverPrice}
        platinumPrice={platinumPrice}
      />

      <AssetList
        assets={assets}
        expandedAssets={expandedAssets}
        onToggleExpanded={toggleAssetExpanded}
        onAddItem={openAddItemForm}
        onEditAsset={handleEditAsset}
        onDeleteAsset={onDeleteAsset}
        onEditItem={onEditItem}
        onDeleteItem={onDeleteItem}
        onExportJSON={onExportJSON}
        onExportCSV={onExportCSV}
        onImport={importAssets}
        onAddAsset={openAddAssetForm}
      />

      {showAssetForm && (
        <AssetForm
          formData={assetForm}
          isEditing={!!editingAsset}
          onSubmit={editingAsset ? onUpdateAsset : onAddAsset}
          onCancel={cancelAssetForm}
          onChange={(field, value) => setAssetForm({ ...assetForm, [field]: value })}
        />
      )}

      {showItemForm && (
        <ItemForm
          formData={itemForm}
          isEditing={!!editingItem}
          onSubmit={editingItem ? onUpdateItem : onAddItem}
          onCancel={cancelItemForm}
          onChange={(field, value) => setItemForm({ ...itemForm, [field]: value })}
        />
      )}
    </section>
  );
}
