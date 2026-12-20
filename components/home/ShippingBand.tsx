import { Mascot } from "@/components/art/Mascot"
import { LOCALE_INFO, formatMoney, type Locale } from "@/lib/locale"

export function ShippingBand({ locale }: { locale: Locale }) {
  const info = LOCALE_INFO[locale]
  return (
    <section className="container-page">
      <div className="grid items-center gap-8 rounded-xl bg-accent-soft p-8 md:grid-cols-[auto_1fr] md:p-12">
        <Mascot pose="parcel" className="w-36 md:w-44" />
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-bold md:text-4xl">
            {info.dutiesIncluded ? "Duties paid at checkout." : `Delivered across India in ${info.delivery}.`}
          </h2>
          <p className="max-w-[60ch] text-muted-foreground">
            {info.dutiesIncluded
              ? `The price you see at checkout includes import duties and taxes, so there's nothing to pay at the door. Delivery in ${info.delivery}, tracked from our studio to you.`
              : "Tracked from our studio to your door, with UPI or card at checkout."}{" "}
            Free shipping over {formatMoney(info.freeShippingFrom, locale)}.
          </p>
        </div>
      </div>
    </section>
  )
}
