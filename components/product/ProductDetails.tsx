import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { LOCALE_INFO, type Locale } from "@/lib/locale"
import type { Product } from "@/lib/catalog"

export function ProductDetails({ product, locale }: { product: Product; locale: Locale }) {
  const info = LOCALE_INFO[locale]
  return (
    <Accordion className="border-t-2 border-foreground">
      <AccordionItem value="specs">
        <AccordionTrigger className="py-5 text-base">Specs</AccordionTrigger>
        <AccordionContent>
          <dl className="grid grid-cols-2 gap-y-2 pb-4 text-sm">
            <dt className="text-muted-foreground">Size</dt><dd>{product.size}</dd>
            <dt className="text-muted-foreground">Binding</dt><dd>{product.binding}</dd>
            <dt className="text-muted-foreground">Pages</dt><dd>{product.pages}</dd>
            <dt className="text-muted-foreground">Paper</dt><dd>{product.gsm} gsm</dd>
            <dt className="text-muted-foreground">Made in</dt><dd>India</dd>
          </dl>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="shipping">
        <AccordionTrigger className="py-5 text-base">Shipping</AccordionTrigger>
        <AccordionContent>
          <p className="pb-4 text-sm text-muted-foreground">
            We ship from India with Shiprocket. Delivery to {info.label} in {info.delivery}, tracked.
            {info.dutiesIncluded && " Duties and taxes are paid at checkout, so there's nothing to pay on delivery."}
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger className="py-5 text-base">Returns</AccordionTrigger>
        <AccordionContent>
          <p className="pb-4 text-sm text-muted-foreground">
            If your order arrives damaged or you receive the wrong item, email us within [X] days of delivery with a photo and we&apos;ll replace it or refund you.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
