import { formatMoney, type Locale } from "@/lib/locale"

export function FreeShippingBar({ remaining, progress, locale }: { remaining: number; progress: number; locale: Locale }) {
  return (
    <div className="border-b-2 border-foreground bg-doodle-yellow px-6 py-4">
      <p className="mb-2 text-sm">
        {remaining > 0 ? (
          <>You&apos;re <strong>{formatMoney(remaining, locale)}</strong> away from free shipping</>
        ) : (
          <span className="font-hand font-bold">free shipping unlocked!</span>
        )}
      </p>
      <div className="h-3 overflow-hidden rounded-full border-2 border-foreground bg-surface" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="Progress to free shipping">
        <div className="h-full origin-left rounded-full bg-accent transition-transform duration-300 ease-out" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>
  )
}
