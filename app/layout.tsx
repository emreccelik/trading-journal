import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import ToastProvider from "@/components/toast-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trading Journal",
  description: "İşlemlerini kaydet, kâr/zararını takip et.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="tr">
        <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
          {children}
          <ToastProvider />
        </body>
      </html>
    </ClerkProvider>
  );
}