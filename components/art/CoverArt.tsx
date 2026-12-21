import type { Cover, Product } from "@/lib/catalog"
import { cn } from "@/lib/utils"

/** Placeholder cover render. Replace with print-file renders of each cover. */
export function CoverArt({ product, cover, className }: { product: Product; cover: Cover; className?: string }) {
  const light = cover.ink === "light"
  return (
    <div className={cn("@container relative flex items-center justify-center bg-surface-sunk", className)}>
      <div
        className={cn(
          "relative aspect-[148/210] w-[58%] rounded-r-md rounded-l-sm shadow-[12px_18px_30px_-12px_rgba(20,20,20,.35)]",
          light ? "text-primary-foreground" : "text-foreground",
        )}
        style={{ backgroundColor: cover.hex }}
      >
        <span className="absolute inset-y-0 left-0 w-[7%] bg-foreground/10" aria-hidden />
        <span className="absolute inset-y-0 right-[14%] w-[3.5%] bg-foreground/80" aria-hidden />
        <div className="absolute right-[22%] bottom-[8%] left-[14%] hidden @[9rem]:block">
          <p className="font-heading text-[clamp(10px,5.2cqw,18px)] font-bold leading-tight tracking-tight">
            {product.name.replace(/^Undated /, "")}
          </p>
          <p className="eyebrow mt-1 text-[clamp(7px,2.6cqw,10px)] opacity-70">
            {product.size} · undated
          </p>
        </div>
      </div>
    </div>
  )
}
