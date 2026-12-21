import { Heart } from "@/components/art/Doodles"
import { LOCALE_INFO, type Locale } from "@/lib/locale"

export function HeartStrip({ locale }: { locale: Locale }) {
  const info = LOCALE_INFO[locale]
  const items = [
    { title: "Undated pages", body: "Start any month, skip any week" },
    { title: "Paper you can see", body: "Inside pages shown before you buy" },
    info.dutiesIncluded
      ? { title: "Duties included", body: "Nothing extra to pay at the door" }
      : { title: "UPI or card", body: "Secure checkout with Razorpay" },
    { title: "Tracked delivery", body: `${info.delivery} with Shiprocket` },
  ]
  return (
    <section aria-label="Why people pick us" className="border-b border-lilac-line bg-surface">
      <ul className="container-page grid grid-cols-2 gap-x-4 gap-y-6 py-8 lg:grid-cols-4">
        {items.map((it) => (
          <li key={it.title} className="flex items-start gap-3">
            <Heart className="mt-0.5 w-7 shrink-0" />
            <div>
              <p className="font-bold">{it.title}</p>
              <p className="text-sm text-muted-foreground">{it.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
