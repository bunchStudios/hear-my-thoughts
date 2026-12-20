export function StockTag({ stock }: { stock: number }) {
  if (stock === 0) return <span className="eyebrow rounded bg-secondary px-2 py-1 text-[10px]">Sold out</span>
  if (stock <= 8) return <span className="eyebrow rounded bg-accent px-2 py-1 text-[10px] text-accent-foreground">Few left</span>
  return null
}
