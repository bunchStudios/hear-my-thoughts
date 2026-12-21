import { Mascot } from "@/components/art/Mascot"
import { HandTitle } from "@/components/home/HandTitle"
import { Reveal } from "@/components/home/Reveal"
import { LOCALE_INFO, type Locale } from "@/lib/locale"

const NUM_BG = ["var(--doodle-yellow)", "var(--doodle-pink)", "var(--doodle-sky)", "var(--doodle-lime)"]

function steps(locale: Locale) {
  const info = LOCALE_INFO[locale]
  return [
    { title: "Pick and pay", body: info.dutiesIncluded ? "Check out as a guest. Pay by card through Razorpay, with duties and taxes in the total." : "Check out as a guest. Pay with UPI or card through Razorpay." },
    { title: "Packed in our studio", body: "We check and pack your order, then email you when it's ready to go." },
    { title: "Tracked to your door", body: `Shipped with Shiprocket, ${info.delivery}. Follow it with your order number.` },
    { title: "Start any day", body: "It's undated, so you write the first date whenever you sit down." },
  ]
}

function Scallop({ n, color }: { n: number; color: string }) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2
    const r = i % 2 === 0 ? 48 : 42
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`
  }).join(" ")
  return (
    <span className="relative grid size-14 place-items-center">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
        <polygon points={pts} fill={color} stroke="var(--foreground)" strokeWidth={3} strokeLinejoin="round" />
      </svg>
      <span className="relative font-hand text-2xl font-extrabold">{n}</span>
    </span>
  )
}

export function HowItWorks({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="how-title" className="relative overflow-hidden border-y border-lilac-line bg-lilac py-20 md:py-24">
      <div className="container-page">
        <HandTitle id="how-title" sub="From checkout to your desk, here's what happens.">how ordering works</HandTitle>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps(locale).map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 80} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-[20px] bg-surface p-6 brutal">
                  <Scallop n={i + 1} color={NUM_BG[i]} />
                  <h3 className="mt-1 text-xl font-bold">{s.title}</h3>
                  <p className="text-[15px] text-ink-soft">{s.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <Mascot pose="parcel" className="anim-bob absolute right-[4%] bottom-4 hidden h-16 w-auto xl:block" />
    </section>
  )
}
