"use client";

import { ToastType } from "@/types";

type ToastProps = {
  toast: ToastType;
};

export default function Toast({ toast }: ToastProps) {
  if (!toast.show) return null;

  return (
    <div className={`toast ${toast.type}`}>
      <span>{toast.type === "success" ? "✓" : "⚠"}</span>
      <span>{toast.message}</span>
    </div>
  );
}
