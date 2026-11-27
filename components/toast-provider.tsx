"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        className: "rounded-2xl border border-stone-200 text-sm shadow-lg",
      }}
    />
  );
}