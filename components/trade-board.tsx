"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useSession } from "@clerk/nextjs";
import { Plus } from "lucide-react";
import { useSupabase } from "@/hooks/use-supabase";
import { signedAmount, type Trade } from "@/lib/trade-types";
import HeaderBar from "@/components/header-bar";
import TradeCard from "@/components/trade-card";
import AddTradeModal from "@/components/add-trade-modal";

export default function TradeBoard() {
  const supabase = useSupabase();
  const { isLoaded, session } = useSession();
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Trade | null>(null);

  useEffect(() => {
    if (!isLoaded || !session) return;

    (async () => {
      const { data, error } = await supabase
        .from("trades")
        .select("*")
        .order("trade_date", { ascending: false })
        .order("created_at", { ascending: false });

      if (error) toast.error("İşlemler yüklenemedi");
      else setTrades(data as Trade[]);
      setLoading(false);
    })();
  }, [isLoaded, session, supabase]);

 const { mainTotal, fundTotal, hasFund } = useMemo(() => {
  let mainTotal = 0;
  let fundTotal = 0;
  let hasFund = false;

  for (const t of trades) {
    if (t.account === "fund") {
      fundTotal += signedAmount(t);
      hasFund = true;
    } else {
      mainTotal += signedAmount(t);
    }
  }

  return { mainTotal, fundTotal, hasFund };
}, [trades]);

  return (
    <>
      <HeaderBar mainTotal={mainTotal} fundTotal={fundTotal} hasFund={hasFund} />

      <main className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-10">
        <div className="mb-6 animate-fade-up">
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            İşlemlerim
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            {trades.length === 0
              ? "İlk işlemini ekleyerek başla."
              : `${trades.length} işlem kayıtlı`}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="min-h-72 animate-pulse rounded-3xl bg-stone-200/60"
              />
            ))
          ) : (
            <>
              {trades.map((trade, i) => (
                <TradeCard key={trade.id} trade={trade} index={i} onEdit={setEditing} />
              ))}

              <button
                onClick={() => setModalOpen(true)}
                style={{ animationDelay: `${trades.length * 60}ms` }}
                className="group animate-fade-up flex min-h-72 w-full flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-stone-300 bg-white/60 text-stone-400 transition duration-300 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-500"
              >
                <span className="flex size-14 items-center justify-center rounded-full bg-stone-100 transition duration-300 group-hover:scale-110 group-hover:bg-orange-100">
                  <Plus className="size-7" />
                </span>
                <span className="text-sm font-medium">Yeni işlem ekle</span>
              </button>
            </>
          )}
        </div>
      </main>

      {(modalOpen || editing) && (
  <AddTradeModal
    key={editing?.id ?? "new"}
    trade={editing ?? undefined}
    onClose={() => {
      setModalOpen(false);
      setEditing(null);
    }}
    onSaved={(saved) =>
      setTrades((prev) =>
        prev.some((t) => t.id === saved.id)
          ? prev.map((t) => (t.id === saved.id ? saved : t))
          : [saved, ...prev]
      )
    }
  />
)}
    </>
  );
}