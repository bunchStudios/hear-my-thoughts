export function StockTag({ stock }: { stock: number }) {
  if (stock === 0) return <span className="rotate-2 rounded-full border-[1.5px] border-foreground bg-secondary px-2.5 py-0.5 font-hand text-xs font-bold">sold out</span>
  if (stock <= 8) return <span className="rotate-2 rounded-full border-[1.5px] border-foreground bg-accent px-2.5 py-0.5 font-hand text-xs font-bold text-accent-foreground">few left</span>
  return null
}
