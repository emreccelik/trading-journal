export type Trade = {
  id: string;
  user_id: string;
  trade_date: string;
  pair: string;
  result: "profit" | "loss";
  account: "main" | "fund";
  amount: number;
  description: string | null;
  image_url: string | null;
  created_at: string;
};

export const PAIRS = [
  "EUR/USD",
  "GBP/USD",
  "USD/JPY",
  "USD/CHF",
  "AUD/USD",
  "USD/CAD",
  "NZD/USD",
  "GBP/JPY",
  "EUR/JPY",
  "XAU/USD",
  "BTC/USD",
  "US30",
  "NAS100",
];

export function formatMoney(value: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "USD",
    signDisplay: "exceptZero",
  }).format(value);
}

export function signedAmount(trade: Pick<Trade, "result" | "amount">) {
  return trade.result === "profit" ? trade.amount : -trade.amount;
}