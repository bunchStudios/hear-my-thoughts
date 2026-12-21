import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HandTitle } from "@/components/home/HandTitle"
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
    <section aria-labelledby="faq-title" className="container-page py-20 md:py-24">
      <HandTitle id="faq-title">questions?</HandTitle>
      <Accordion className="mx-auto mt-12 flex max-w-3xl flex-col gap-3">
        {items.map((item) => (
          <AccordionItem key={item.q} value={item.q} className="rounded-2xl bg-surface px-5 brutal-sm not-last:border-[1.5px] data-[open]:bg-butter-soft">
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
