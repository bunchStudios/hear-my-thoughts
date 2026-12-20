"use client"

import { Check, CreditCard, Package, Truck, BookOpen } from "lucide-react"
import { Mascot, type MascotPose } from "@/components/art/Mascot"
import { useActiveStep } from "@/hooks/useActiveStep"
import { LOCALE_INFO, type Locale } from "@/lib/locale"
import { cn } from "@/lib/utils"

type Step = { icon: typeof Check; status: string; title: string; body: string; pose: MascotPose; when: string }

function stepsFor(locale: Locale): Step[] {
  const info = LOCALE_INFO[locale]
  return [
    {
      icon: CreditCard, status: "Paid", pose: "idle", when: "Day 0",
      title: "Pick your layout and pay.",
      body: info.dutiesIncluded
        ? "No account needed. Pay by card through Razorpay. Duties and taxes are in the total you see, so there's nothing to pay at the door."
        : "No account needed. Pay with UPI or card through Razorpay. Prices include GST.",
    },
    {
      icon: Package, status: "Packed", pose: "parcel", when: "[Day 1–3]",
      title: "We pack it in our studio.",
      body: "Your order is checked and packed [in a rigid box]. You get an email when it's packed.",
    },
    {
      icon: Truck, status: "Shipped", pose: "parcel", when: info.delivery,
      title: "Tracked all the way to you.",
      body: "It ships with Shiprocket. Follow it from your account, or from the tracking page with your order number and email.",
    },
    {
      icon: BookOpen, status: "Delivered", pose: "cheer", when: "Any day",
      title: "Open it and start today.",
      body: "It's undated, so you write the first date whenever you sit down. Skip a week later and nothing goes to waste.",
    },
  ]
}

export function HowItWorks({ locale }: { locale: Locale }) {
  const steps = stepsFor(locale)
  const { active, setRef } = useActiveStep(steps.length)

  return (
    <section className="bg-doodle-lime py-24">
      <div className="container-page">
        <div className="mb-14 flex max-w-3xl flex-col gap-4">
          <h2 className="text-4xl font-bold md:text-6xl">From checkout to your first page.</h2>
        </div>
        <div className="grid gap-12 lg:grid-cols-2">
          <ol className="flex flex-col">
            {steps.map((s, i) => (
              <li
                key={s.status}
                ref={setRef(i)}
                data-step={i}
                className={cn(
                  "flex gap-5 border-l-2 py-8 pl-6 transition-colors duration-300 lg:min-h-[44vh] lg:py-12",
                  i === active ? "border-foreground" : "border-foreground/25",
                )}
              >
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                    i === active ? "border-2 border-foreground bg-accent text-accent-foreground shadow-[2px_2px_0_var(--foreground)]" : "border-2 border-foreground/40 bg-background",
                  )}
                >
                  <s.icon className="size-5" />
                </span>
                <div className={cn("flex flex-col gap-2 transition-opacity duration-300", i === active ? "opacity-100" : "lg:opacity-45")}>
                  <span className="font-hand text-base font-semibold">step {i + 1} · {s.when}</span>
                  <h3 className="text-3xl font-bold">{s.title}</h3>
                  <p className="max-w-[46ch] text-foreground/75">{s.body}</p>
                  <OrderCard steps={steps} active={i} compact className="mt-4 lg:hidden" />
                </div>
              </li>
            ))}
          </ol>
          <div className="hidden lg:block">
            <div className="sticky top-36">
              <OrderCard steps={steps} active={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function OrderCard({ steps, active, className, compact = false }: { steps: Step[]; active: number; className?: string; compact?: boolean }) {
  const step = steps[active]
  return (
    <div className={cn("overflow-hidden rounded-xl bg-background brutal", className)}>
      <div className="flex items-center justify-between border-b-2 border-foreground px-6 py-4">
        <span className="font-mono text-xs text-muted-foreground">Order #HMT-[0000]</span>
        <span className="eyebrow rounded-full border-2 border-foreground bg-accent px-2.5 py-1 text-[10px] text-accent-foreground">{step.status}</span>
      </div>
      <div className={cn("flex items-center justify-center bg-doodle-yellow", compact ? "py-3" : "border-b-2 border-foreground py-8")}>
        <Mascot key={`${active}-${step.pose}`} pose={step.pose} className={cn("animate-in fade-in-0 zoom-in-95 duration-300", compact ? "w-24" : "w-52")} />
      </div>
      <ol className={cn("flex-col gap-0 px-6 py-5", compact ? "hidden" : "flex")}>
        {steps.map((s, i) => (
          <li key={s.status} className="flex items-center gap-3 py-1.5 text-sm">
            <span
              className={cn(
                "flex size-5 items-center justify-center rounded-full border transition-colors duration-300",
                i <= active ? "border-foreground bg-foreground text-primary-foreground" : "border-border",
              )}
            >
              {i <= active && <Check className="size-3" />}
            </span>
            <span className={cn(i <= active ? "text-foreground" : "text-muted-foreground")}>{s.status}</span>
            <span className="ml-auto font-mono text-xs text-muted-foreground">{s.when}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
