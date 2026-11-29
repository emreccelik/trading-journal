import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import ToastProvider from "@/components/toast-provider";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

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
    <ClerkProvider appearance={{
    variables: { colorPrimary: "#ea580c", borderRadius: "0.75rem" },
  }}>
      <html lang="tr" className={cn("font-sans", geist.variable)}>
        <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
          {children}
          <ToastProvider />
        </body>
      </html>
    </ClerkProvider>
  );
}