// How much of today's catch is left. Turns amber when stock runs low.
const FULL_STOCK_KG = 40;

export default function StockBar({ inStockKg }: { inStockKg: number }) {
  const low = inStockKg <= 10;
  const percent = Math.max(6, Math.min(100, (inStockKg / FULL_STOCK_KG) * 100));

  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className={low ? "font-medium text-amber" : "text-muted"}>
          {low ? `Only ${inStockKg} kg left` : `${inStockKg} kg in stock`}
        </span>
        <span className="text-muted">today&apos;s catch</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/10">
        <div className={`h-full rounded-full ${low ? "bg-amber" : "bg-sea"}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
