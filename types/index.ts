// Type definitions for the asset tracking application

export type Section = "dashboard" | "realtime" | "profile" | "account" | "admin" | "assets";
export type UserRole = "admin" | "user";
export type AssetType = "gold-bar" | "gold-coin" | "silver-bar" | "silver-coin" | "platinum-bar" | "jewelry" | "other";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "inactive";
};

export type PriceHistory = {
  time: string;
  price: number;
  change: number;
  volume: string;
};

export type ProfileData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
};

export type AssetItem = {
  id: string;
  weight: number;
  weightUnit: "oz" | "g" | "kg";
  purchasePrice: number;
  purchaseDate: string;
  currentValue: number;
  location: string;
  serialNumber?: string;
  imageUrl?: string;
  notes: string;
};

export type Asset = {
  id: string;
  name: string;
  type: AssetType;
  purity: number;
  items: AssetItem[];
};

export type AssetTotals = {
  quantity: number;
  totalPurchasePrice: number;
  totalCurrentValue: number;
  totalWeight: number;
};

export type ToastType = {
  show: boolean;
  message: string;
  type: "success" | "error";
};
