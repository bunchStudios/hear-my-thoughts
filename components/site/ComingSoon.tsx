import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mascot } from "@/components/art/Mascot"
import type { Locale } from "@/lib/locale"

export function ComingSoon({ title, body, locale }: { title: string; body: string; locale: Locale }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
      <Mascot pose="sleep" className="h-20 w-auto" />
      <h1 className="font-hand text-4xl font-extrabold text-lilac-ink">{title}</h1>
      <p className="text-ink-soft">{body}</p>
      <Button size="lg" render={<Link href={`/${locale}/planners`} />} nativeButton={false}>Pick your layout</Button>
    </div>
  )
}
