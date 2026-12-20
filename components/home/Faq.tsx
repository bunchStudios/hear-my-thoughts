import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { LOCALE_INFO, formatMoney, type Locale } from "@/lib/locale"

export function Faq({ locale }: { locale: Locale }) {
  const info = LOCALE_INFO[locale]
  const items = [
    { q: "What does undated mean?", a: "No dates are printed. You write the date when you plan, so you can start in any month and skip weeks without leaving blank pages." },
    { q: "Do I need an account to order?", a: "No. You can check out as a guest. After your order you can create an account with a one-time email code to track it, or track it with your order number and email." },
    info.dutiesIncluded
      ? { q: "Will I pay customs or duties on delivery?", a: "Duties and taxes are calculated and paid at checkout, so the total you see is what you pay." }
      : { q: "How can I pay?", a: "UPI or card, through Razorpay. Prices include GST." },
    { q: "How long does delivery take?", a: `Delivery to ${info.label} takes ${info.delivery}, tracked with Shiprocket. Shipping is free over ${formatMoney(info.freeShippingFrom, locale)}.` },
    { q: "What if my order arrives damaged?", a: "Email us within [X] days of delivery with a photo and we'll replace it or refund you." },
  ]
  return (
    <section className="container-page grid gap-10 py-24 lg:grid-cols-[1fr_1.4fr]">
      <div className="flex flex-col gap-4">
        <p className="font-hand text-lg font-semibold text-accent">questions?</p>
        <h2 className="text-4xl font-bold md:text-5xl">Before you order.</h2>
      </div>
      <Accordion className="flex flex-col gap-3">
        {items.map((item) => (
          <AccordionItem key={item.q} value={item.q} className="rounded-xl bg-surface px-5 brutal-sm not-last:border-b-2">
            <AccordionTrigger className="py-5 text-left text-lg font-medium">{item.q}</AccordionTrigger>
            <AccordionContent>
              <p className="max-w-[60ch] pb-5 text-muted-foreground">{item.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
