"use client";

import { UserButton } from "@clerk/nextjs";
import { Landmark, LineChart, Wallet, type LucideIcon } from "lucide-react";
import { formatMoney } from "@/lib/trade-types";

function BalancePill({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
}) {
  const positive = value >= 0;

  return (
    <div
      className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors duration-500 md:px-3 md:text-sm ${
        positive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
      }`}
    >
      <Icon className="size-4" />
      <span className="hidden md:inline">{label}</span>
      <span>{formatMoney(value)}</span>
    </div>
  );
}

export default function HeaderBar({
  mainTotal,
  fundTotal,
  hasFund,
}: {
  mainTotal: number;
  fundTotal: number;
  hasFund: boolean;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-orange-500 text-white">
            <LineChart className="size-5" />
          </span>
          <span className="hidden text-base font-semibold tracking-tight sm:inline md:text-lg">
  Trading Journal
</span>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
  <BalancePill label="Ana bakiye" value={mainTotal} icon={Wallet} />
  {hasFund && <BalancePill label="Fon" value={fundTotal} icon={Landmark} />}
  <UserButton />
</div>
      </div>
    </header>
  );
}