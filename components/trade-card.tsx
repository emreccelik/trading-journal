import { ArrowDownRight, ArrowUpRight, CalendarDays, ImageIcon, Pencil } from "lucide-react";
import { formatMoney, signedAmount, type Trade } from "@/lib/trade-types";

export default function TradeCard({
  trade,
  index,
  onEdit,
}: {
  trade: Trade;
  index: number;
  onEdit: (trade: Trade) => void;
}) {
  const isProfit = trade.result === "profit";

  return (
    <article
      style={{ animationDelay: `${index * 60}ms` }}
      className="animate-fade-up relative flex min-h-72 flex-col overflow-hidden rounded-3xl ..."
    >
      <button
  type="button"
  onClick={() => onEdit(trade)}
  aria-label="Düzenle"
  className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-stone-500 shadow transition hover:scale-110 hover:text-orange-500"
>
  <Pencil className="size-4" />
</button>
      {trade.image_url ? (
        <a href={trade.image_url} target="_blank" rel="noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={trade.image_url}
            alt={trade.pair}
            className="h-40 w-full object-cover transition duration-500 hover:scale-105"
          />
        </a>
      ) : (
        <div className="flex h-40 w-full items-center justify-center bg-stone-100 text-stone-300">
          <ImageIcon className="size-8" />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
  {trade.pair}
  {trade.account === "fund" && (
    <span className="rounded-full bg-violet-50 px-2 py-0.5 text-xs font-medium text-violet-600">
      Fon
    </span>
  )}
</h3>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-stone-500">
              <CalendarDays className="size-3.5" />
              {new Date(trade.trade_date).toLocaleDateString("tr-TR")}
            </p>
          </div>

          <span
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-semibold ${
              isProfit
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700"
            }`}
          >
            {isProfit ? (
              <ArrowUpRight className="size-4" />
            ) : (
              <ArrowDownRight className="size-4" />
            )}
            {formatMoney(signedAmount(trade))}
          </span>
        </div>

        {trade.description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-stone-600">
            {trade.description}
          </p>
        )}
      </div>
    </article>
  );
}