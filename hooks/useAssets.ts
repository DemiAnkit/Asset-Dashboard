"use client";

import { useState, useEffect, useCallback } from "react";
import { Asset, AssetItem, AssetType } from "@/types";
import { calculateItemCurrentValue } from "@/utils/calculations";
import { initialAssets } from "@/constants/mockData";

export function useAssets(
  goldPrice: number,
  silverPrice: number,
  platinumPrice: number
) {
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const [showAssetForm, setShowAssetForm] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [showItemForm, setShowItemForm] = useState(false);
  const [selectedAssetForItem, setSelectedAssetForItem] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<{ assetId: string; item: AssetItem } | null>(null);
  const [expandedAssets, setExpandedAssets] = useState<Set<string>>(new Set());

  const [assetForm, setAssetForm] = useState({
    name: "",
    type: "gold-coin" as AssetType,
    purity: 99.9,
  });

  const [itemForm, setItemForm] = useState<Omit<AssetItem, "id" | "currentValue">>({
    weight: 1,
    weightUnit: "oz",
    purchasePrice: 0,
    purchaseDate: new Date().toISOString().split("T")[0],
    location: "",
    serialNumber: "",
    imageUrl: "",
    notes: ""
  });

  // Update item values when prices change
  useEffect(() => {
    setAssets(prevAssets =>
      prevAssets.map(asset => ({
        ...asset,
        items: asset.items.map(item => ({
          ...item,
          currentValue: calculateItemCurrentValue(item, asset.type, asset.purity, goldPrice, silverPrice, platinumPrice)
        }))
      }))
    );
  }, [goldPrice, silverPrice, platinumPrice]);

  const handleAddAsset = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const newAsset: Asset = {
      ...assetForm,
      id: Date.now().toString(),
      items: []
    };
    setAssets([...assets, newAsset]);
    setShowAssetForm(false);
    setAssetForm({ name: "", type: "gold-coin", purity: 99.9 });
    return "Asset category created! Now add items to it.";
  }, [assetForm, assets]);

  const openAddAssetForm = useCallback(() => {
    setEditingAsset(null);
    setAssetForm({ name: "", type: "gold-coin", purity: 99.9 });
    setShowAssetForm(true);
  }, []);

  const handleEditAsset = useCallback((asset: Asset) => {
    setEditingAsset(asset);
    setAssetForm({ name: asset.name, type: asset.type, purity: asset.purity });
    setShowAssetForm(true);
  }, []);

  const handleUpdateAsset = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAsset) return "No asset selected for update";

    setAssets(assets.map(a =>
      a.id === editingAsset.id ? { ...a, ...assetForm } : a
    ));
    setShowAssetForm(false);
    setEditingAsset(null);
    setAssetForm({ name: "", type: "gold-coin", purity: 99.9 });
    return "Asset updated successfully!";
  }, [editingAsset, assetForm, assets]);

  const handleDeleteAsset = useCallback((assetId: string) => {
    setAssets(assets.filter(a => a.id !== assetId));
    return "Asset deleted successfully!";
  }, [assets]);

  const handleAddItem = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssetForItem) return "No asset selected";

    const asset = assets.find(a => a.id === selectedAssetForItem);
    if (!asset) return "Asset not found";

    const currentValue = calculateItemCurrentValue(itemForm, asset.type, asset.purity, goldPrice, silverPrice, platinumPrice);
    const newItem: AssetItem = {
      ...itemForm,
      id: `item-${Date.now()}`,
      currentValue
    };

    setAssets(assets.map(a =>
      a.id === selectedAssetForItem
        ? { ...a, items: [...a.items, newItem] }
        : a
    ));

    setShowItemForm(false);
    setSelectedAssetForItem(null);
    setItemForm({
      weight: 1,
      weightUnit: "oz",
      purchasePrice: 0,
      purchaseDate: new Date().toISOString().split("T")[0],
      location: "",
      serialNumber: "",
      imageUrl: "",
      notes: ""
    });
    return "Item added successfully!";
  }, [selectedAssetForItem, itemForm, assets, goldPrice, silverPrice, platinumPrice]);

  const handleEditItem = useCallback((assetId: string, item: AssetItem) => {
    setEditingItem({ assetId, item });
    setSelectedAssetForItem(assetId);
    setItemForm({
      weight: item.weight,
      weightUnit: item.weightUnit,
      purchasePrice: item.purchasePrice,
      purchaseDate: item.purchaseDate,
      location: item.location,
      serialNumber: item.serialNumber,
      imageUrl: item.imageUrl,
      notes: item.notes
    });
    setShowItemForm(true);
  }, []);

  const handleUpdateItem = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return "No item selected for update";

    const asset = assets.find(a => a.id === editingItem.assetId);
    if (!asset) return "Asset not found";

    const currentValue = calculateItemCurrentValue(itemForm, asset.type, asset.purity, goldPrice, silverPrice, platinumPrice);

    setAssets(assets.map(a =>
      a.id === editingItem.assetId
        ? {
            ...a,
            items: a.items.map(item =>
              item.id === editingItem.item.id
                ? { ...itemForm, id: item.id, currentValue }
                : item
            )
          }
        : a
    ));

    setShowItemForm(false);
    setEditingItem(null);
    setSelectedAssetForItem(null);
    setItemForm({
      weight: 1,
      weightUnit: "oz",
      purchasePrice: 0,
      purchaseDate: new Date().toISOString().split("T")[0],
      location: "",
      serialNumber: "",
      imageUrl: "",
      notes: ""
    });
    return "Item updated successfully!";
  }, [editingItem, itemForm, assets, goldPrice, silverPrice, platinumPrice]);

  const handleDeleteItem = useCallback((assetId: string, itemId: string) => {
    setAssets(assets.map(a =>
      a.id === assetId
        ? { ...a, items: a.items.filter(item => item.id !== itemId) }
        : a
    ));
    return "Item deleted successfully!";
  }, [assets]);

  const toggleAssetExpanded = useCallback((assetId: string) => {
    setExpandedAssets(prev => {
      const newSet = new Set(prev);
      if (newSet.has(assetId)) {
        newSet.delete(assetId);
      } else {
        newSet.add(assetId);
      }
      return newSet;
    });
  }, []);

  const openAddItemForm = useCallback((assetId: string) => {
    setSelectedAssetForItem(assetId);
    setShowItemForm(true);
  }, []);

  const cancelAssetForm = useCallback(() => {
    setShowAssetForm(false);
    setEditingAsset(null);
    setAssetForm({ name: "", type: "gold-coin", purity: 99.9 });
  }, []);

  const cancelItemForm = useCallback(() => {
    setShowItemForm(false);
    setEditingItem(null);
    setSelectedAssetForItem(null);
    setItemForm({
      weight: 1,
      weightUnit: "oz",
      purchasePrice: 0,
      purchaseDate: new Date().toISOString().split("T")[0],
      location: "",
      serialNumber: "",
      imageUrl: "",
      notes: ""
    });
  }, []);

  const exportAssets = useCallback(() => {
    const dataStr = JSON.stringify(assets, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `asset-inventory-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    return "Assets exported successfully!";
  }, [assets]);

  const exportAsCSV = useCallback(() => {
    const headers = ['Name', 'Type', 'Quantity', 'Weight', 'Unit', 'Purity %', 'Purchase Price', 'Current Value', 'Purchase Date', 'Location', 'Serial Number', 'Notes'];
    const csvData = assets.flatMap(a =>
      a.items.map(item => [
        a.name,
        a.type,
        1,
        item.weight,
        item.weightUnit,
        a.purity,
        item.purchasePrice,
        item.currentValue.toFixed(2),
        item.purchaseDate,
        item.location,
        item.serialNumber || '',
        item.notes
      ])
    );

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const dataBlob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `asset-inventory-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    return "Assets exported as CSV!";
  }, [assets]);

  const importAssets = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importedAssets = JSON.parse(content);

        const validatedAssets = importedAssets.map((asset: Asset) => ({
          ...asset,
          items: asset.items.map(item => ({
            ...item,
            currentValue: calculateItemCurrentValue(item, asset.type, asset.purity, goldPrice, silverPrice, platinumPrice)
          }))
        }));

        setAssets(validatedAssets);
        return `Successfully imported ${validatedAssets.length} assets!`;
      } catch (error) {
        return "Error importing assets. Please check file format.";
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  }, [goldPrice, silverPrice, platinumPrice]);

  return {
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
  };
}
