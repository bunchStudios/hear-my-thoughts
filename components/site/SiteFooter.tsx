import Link from "next/link"
import { Mascot } from "@/components/art/Mascot"
import { NewsletterForm } from "@/components/site/NewsletterForm"
import { CONTACT, FOOTER_COLUMNS, LEGAL_LINKS } from "@/lib/nav"
import type { Locale } from "@/lib/locale"

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)] lg:py-20">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-primary-foreground p-1.5">
              <Mascot className="h-10 w-auto" />
            </span>
            <span className="font-hand text-2xl font-extrabold">hear my thoughts</span>
          </div>
          <p className="max-w-[34ch] text-[15px] text-primary-foreground/75">Undated planners, notebooks and diaries, designed and made in India.</p>
          <NewsletterForm />
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="mb-4 font-hand text-lg font-bold text-doodle-yellow">{col.title}</p>
            <ul className="flex flex-col gap-2.5 text-[15px]">
              {col.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={`/${locale}/${href}`} className="hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="mb-4 font-hand text-lg font-bold text-doodle-yellow">contact us</p>
          <ul className="flex flex-col gap-2.5 text-[15px] text-primary-foreground/75">
            <li>{CONTACT.email}</li>
            <li>{CONTACT.phone}</li>
            <li>{CONTACT.hours}</li>
            <li><Link href={`/${locale}/contact`} className="text-primary-foreground hover:underline">Contact form</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-page flex flex-col gap-3 border-t border-primary-foreground/15 py-6 text-[13px] text-primary-foreground/65 sm:flex-row sm:justify-between">
        <p>© Hear My Thoughts</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {LEGAL_LINKS.map(([href, label]) => (
            <li key={href}><Link href={`/${locale}/${href}`} className="hover:text-primary-foreground">{label}</Link></li>
          ))}
          <li>Payments secured by Razorpay</li>
        </ul>
      </div>
    </footer>
  )
}
