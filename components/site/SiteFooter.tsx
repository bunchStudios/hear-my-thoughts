import Link from "next/link"
import { Mascot } from "@/components/art/Mascot"
import type { Locale } from "@/lib/locale"

const COLS = [
  { title: "Shop", links: [["planners", "Planners"], ["notebooks", "Notebooks"], ["diaries", "Diaries"], ["compare-layouts", "Compare layouts"]] },
  { title: "Help", links: [["track", "Track an order"], ["help/shipping", "Shipping"], ["help/returns", "Returns"], ["contact", "Contact"]] },
  { title: "Legal", links: [["legal/privacy", "Privacy"], ["legal/terms", "Terms"], ["legal/cookies", "Cookies"], ["legal/refunds", "Refunds"]] },
] as const

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-24 border-t bg-background">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-4">
          <Mascot className="w-24" />
          <p className="max-w-[18ch] font-heading text-3xl font-bold leading-none tracking-tight">The planner you&apos;ll actually finish.</p>
          <p className="text-sm text-muted-foreground">Designed and made in India.</p>
        </div>
        {COLS.map((col) => (
          <div key={col.title}>
            <p className="eyebrow mb-4 text-muted-foreground">{col.title}</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              {col.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={`/${locale}/${href}`} className="hover:underline hover:underline-offset-4">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-page flex flex-col gap-2 border-t py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <p>© Hear My Thoughts</p>
        <p>Payments secured by Razorpay</p>
      </div>
    </footer>
  )
}
