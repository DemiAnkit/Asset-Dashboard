// Mock data for the application

import { User, Asset } from "@/types";

export const mockUsers: User[] = [
  { id: "1", name: "John Doe", email: "john@example.com", role: "admin", status: "active" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", role: "user", status: "active" },
  { id: "3", name: "Bob Wilson", email: "bob@example.com", role: "user", status: "inactive" },
];

export const initialAssets: Asset[] = [
  {
    id: "1",
    name: "American Gold Eagle",
    type: "gold-coin",
    purity: 91.67,
    items: [
      {
        id: "item-1-1",
        weight: 1,
        weightUnit: "oz",
        purchasePrice: 1950,
        purchaseDate: "2024-01-15",
        currentValue: 1855.2,
        location: "Home Safe",
        serialNumber: "AGE-2023-001",
        notes: "2023 Edition"
      },
      {
        id: "item-1-2",
        weight: 1,
        weightUnit: "oz",
        purchasePrice: 1980,
        purchaseDate: "2024-02-20",
        currentValue: 1855.2,
        location: "Home Safe",
        serialNumber: "AGE-2024-002",
        notes: "2024 Edition"
      }
    ]
  },
  {
    id: "2",
    name: "Silver Bar",
    type: "silver-bar",
    purity: 99.9,
    items: [
      {
        id: "item-2-1",
        weight: 10,
        weightUnit: "oz",
        purchasePrice: 220,
        purchaseDate: "2024-02-10",
        currentValue: 234.5,
        location: "Bank Vault",
        notes: "Johnson Matthey"
      }
    ]
  },
  {
    id: "3",
    name: "Gold Bar",
    type: "gold-bar",
    purity: 99.99,
    items: [
      {
        id: "item-3-1",
        weight: 100,
        weightUnit: "g",
        purchasePrice: 6200,
        purchaseDate: "2023-12-05",
        currentValue: 6510,
        location: "Bank Vault",
        serialNumber: "PS-100G-12345",
        notes: "PAMP Suisse"
      }
    ]
  }
];
