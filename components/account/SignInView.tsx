"use client"

import { Loader2 } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/forms/Field"
import { Mascot } from "@/components/art/Mascot"
import { useSignIn } from "@/hooks/useSignIn"
import { DEMO_CODE } from "@/lib/commerce/demoService"
import type { Locale } from "@/lib/locale"

/** Only same-site paths are allowed as a redirect target. */
const safeNext = (v: string | null, locale: Locale) => (v && v.startsWith("/") && !v.startsWith("//") ? v : `/${locale}/account`)

export function SignInView({ locale }: { locale: Locale }) {
  const params = useSearchParams()
  const s = useSignIn(safeNext(params.get("next"), locale), params.get("email") ?? "")
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6 rounded-[28px] bg-surface p-7 brutal sm:p-10">
      <div className="flex flex-col items-center gap-3 text-center">
        <Mascot className="h-14 w-auto" />
        <h1 className="text-3xl font-extrabold">Sign in</h1>
        <p className="text-ink-soft">{s.stage === "email" ? "We'll email you a 6-digit code. No password needed." : <>We sent a code to <span className="font-semibold text-foreground">{s.email}</span>.</>}</p>
      </div>

      {s.stage === "email" ? (
        <form onSubmit={s.submitEmail} noValidate className="flex flex-col gap-5">
          <Field id="signin-email" label="Email" type="email" autoComplete="email" inputMode="email" autoFocus value={s.email} error={s.error ?? undefined} onValueChange={s.setEmail} />
          <Button type="submit" size="lg" disabled={s.busy}>{s.busy ? <><Loader2 className="size-4 animate-spin" /> Sending</> : "Send code"}</Button>
        </form>
      ) : (
        <form onSubmit={s.submitCode} noValidate className="flex flex-col gap-5">
          <Field id="signin-code" label="Code" autoComplete="one-time-code" inputMode="numeric" autoFocus value={s.code} error={s.error ?? undefined} onValueChange={s.setCode}
            className="[&_input]:text-center [&_input]:font-mono [&_input]:text-2xl [&_input]:tracking-[0.5em]"
            hint={<>Test sign-in: use <span className="font-mono font-semibold">{DEMO_CODE}</span>. No email is sent in this preview.</>} />
          <Button type="submit" size="lg" disabled={s.busy || s.code.length !== 6}>{s.busy ? <><Loader2 className="size-4 animate-spin" /> Checking</> : "Sign in"}</Button>
          <div className="flex justify-between text-sm">
            <Button type="button" variant="link" className="px-0" onClick={s.changeEmail}>Use another email</Button>
            <Button type="button" variant="link" className="px-0" disabled={s.busy} onClick={s.resend}>Send a new code</Button>
          </div>
        </form>
      )}
    </div>
  )
}
