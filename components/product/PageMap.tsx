import type { Product } from "@/lib/catalog"

export function PageMap({ product }: { product: Product }) {
  const total = product.pageMap.reduce((n, r) => n + r.count, 0)
  return (
    <section aria-labelledby="whats-inside" className="flex flex-col gap-4">
      <h2 id="whats-inside" className="text-2xl font-bold">What&apos;s inside</h2>
      <div className="flex h-3 overflow-hidden rounded-full" aria-hidden>
        {product.pageMap.map((row, i) => (
          <span key={row.label} className={["bg-foreground", "bg-accent", "bg-foreground/40", "bg-foreground/15"][i % 4]} style={{ width: `${(row.count / total) * 100}%` }} />
        ))}
      </div>
      <dl className="divide-y border-y">
        {product.pageMap.map((row, i) => (
          <div key={row.label} className="flex items-center justify-between py-3 text-sm">
            <dt className="flex items-center gap-2.5">
              <span className={["bg-foreground", "bg-accent", "bg-foreground/40", "bg-foreground/15"][i % 4] + " size-2.5 rounded-full"} aria-hidden />
              {row.label}
            </dt>
            <dd className="font-mono">× {row.count}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
