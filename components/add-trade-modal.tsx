"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useUser } from "@clerk/nextjs";
import { ImagePlus, Landmark, Loader2, TrendingDown, TrendingUp, Wallet, X } from "lucide-react";
import { useSupabase } from "@/hooks/use-supabase";
import type { Trade } from "@/lib/trade-types";


type Props = {
  trade?: Trade;
  onClose: () => void;
  onSaved: (trade: Trade) => void;
};


const inputCls =
  "w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100";

export default function AddTradeModal({ trade, onClose, onSaved }: Props) {
  const supabase = useSupabase();
  const { user } = useUser();
  const fileRef = useRef<HTMLInputElement>(null);
  const [account, setAccount] = useState<"main" | "fund">(trade?.account ?? "main");

  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState<string | null>(trade?.image_url ?? null);
const [tradeDate, setTradeDate] = useState(
  trade?.trade_date ?? new Date().toLocaleDateString("sv-SE")
);
const [pair, setPair] = useState(trade?.pair ?? "");
const [result, setResult] = useState<"profit" | "loss">(trade?.result ?? "profit");
const [amount, setAmount] = useState(trade ? String(trade.amount) : "");
const [description, setDescription] = useState(trade?.description ?? "");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) {
      toast.error("Fotoğraf en fazla 5 MB olabilir");
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  function removeFile() {
    setFile(null);
    setPreview(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  if (!user) return;

  const value = Number(amount);
  if (!pair.trim()) return toast.error("Parite yazmalısın");
  if (!value || value <= 0) return toast.error("Geçerli bir tutar gir");

  setSaving(true);
  try {
    let imageUrl: string | null = null;

    if (file) {
      const ext = file.name.split(".").pop() ?? "jpg";
      const path = `${user.id}/${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("trade-images")
        .upload(path, file);
      if (upErr) throw upErr;
      imageUrl = supabase.storage.from("trade-images").getPublicUrl(path).data
        .publicUrl;
    } else if (preview) {
      // yeni dosya seçilmedi, mevcut fotoğraf korunuyor
      imageUrl = trade?.image_url ?? null;
    }

    const payload = {
  account,
  trade_date: tradeDate,
  pair: pair.trim().toUpperCase(),
  result,
  amount: value,
  description: description.trim() || null,
  image_url: imageUrl,
};

    const query = trade
      ? supabase.from("trades").update(payload).eq("id", trade.id)
      : supabase.from("trades").insert(payload);

    const { data, error } = await query.select().single();
    if (error) throw error;

    // fotoğraf değiştiyse ya da kaldırıldıysa eski dosyayı storage'dan sil
    if (trade?.image_url && trade.image_url !== imageUrl) {
      const oldPath = trade.image_url.split("/trade-images/")[1];
      if (oldPath) await supabase.storage.from("trade-images").remove([oldPath]);
    }

    onSaved(data as Trade);
    toast.success(trade ? "İşlem güncellendi" : "İşlem kaydedildi");
    onClose();
  } catch (err) {
    console.error(err);
    toast.error("Kaydedilemedi, tekrar dene");
  } finally {
    setSaving(false);
  }
}

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-900/40 backdrop-blur-sm md:items-center md:p-4"
    >
      <form
        onSubmit={handleSubmit}
        className="animate-pop-in max-h-dvh w-full max-w-lg space-y-5 overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl md:rounded-3xl md:p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">
  {trade ? "İşlemi düzenle" : "Yeni işlem"}
</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Fotoğraf */}
        {preview ? (
          <div className="relative overflow-hidden rounded-2xl border border-stone-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="Önizleme" className="h-48 w-full object-cover" />
            <button
              type="button"
              onClick={removeFile}
              className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 shadow transition hover:bg-white"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex h-32 w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-stone-300 text-stone-400 transition hover:border-orange-400 hover:bg-orange-50 hover:text-orange-500"
          >
            <ImagePlus className="size-6" />
            <span className="text-sm">Grafik / ekran görüntüsü ekle</span>
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />

        {/* Hesap: Ana bakiye / Fon */}
<div className="grid grid-cols-2 gap-3">
  <button
    type="button"
    onClick={() => setAccount("main")}
    className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold transition ${
      account === "main"
        ? "border-orange-500 bg-orange-50 text-orange-700"
        : "border-stone-200 text-stone-400 hover:bg-stone-50"
    }`}
  >
    <Wallet className="size-4" /> Ana bakiye
  </button>
  <button
    type="button"
    onClick={() => setAccount("fund")}
    className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold transition ${
      account === "fund"
        ? "border-violet-500 bg-violet-50 text-violet-700"
        : "border-stone-200 text-stone-400 hover:bg-stone-50"
    }`}
  >
    <Landmark className="size-4" /> Fon
  </button>
</div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="space-y-1.5">
            <span className="text-xs font-medium text-stone-500">Tarih</span>
            <input
              type="date"
              required
              value={tradeDate}
              onChange={(e) => setTradeDate(e.target.value)}
              className={inputCls}
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-medium text-stone-500">Parite</span>
            <input
              required
              placeholder="BTC"
              value={pair}
              onChange={(e) => setPair(e.target.value)}
              className={inputCls}
            />
          </label>
        </div>

        {/* Kâr / Zarar */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setResult("profit")}
            className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold transition ${
              result === "profit"
                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                : "border-stone-200 text-stone-400 hover:bg-stone-50"
            }`}
          >
            <TrendingUp className="size-4" /> Kâr
          </button>
          <button
            type="button"
            onClick={() => setResult("loss")}
            className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold transition ${
              result === "loss"
                ? "border-rose-500 bg-rose-50 text-rose-700"
                : "border-stone-200 text-stone-400 hover:bg-stone-50"
            }`}
          >
            <TrendingDown className="size-4" /> Zarar
          </button>
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-stone-500">
            Gelen / giden para ($)
          </span>
          <input
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0"
            required
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputCls}
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-stone-500">Açıklama</span>
          <textarea
            rows={3}
            placeholder="Neden girdin, nasıl çıktın, ne öğrendin?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`${inputCls} resize-none`}
          />
        </label>

        <button
          type="submit"
          disabled={saving}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-3 text-sm font-semibold text-white transition hover:bg-stone-700 disabled:opacity-60"
        >
          {saving && <Loader2 className="size-4 animate-spin" />}
          {saving ? "Kaydediliyor..." : trade ? "Güncelle" : "Kaydet"}
        </button>
      </form>
    </div>
  );
}