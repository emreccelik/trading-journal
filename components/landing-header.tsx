import { LineChart } from "lucide-react";
import AccountSheet from "@/components/account-sheet";

export default function LandingHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-orange-500 text-white">
            <LineChart className="size-5" />
          </span>
          <span className="hidden text-base font-semibold tracking-tight sm:inline md:text-lg">
            Trading Journal
          </span>
        </div>

        <AccountSheet />
      </div>
    </header>
  );
}