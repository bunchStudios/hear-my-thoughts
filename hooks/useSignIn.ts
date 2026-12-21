"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/stores/useAuthStore"
import { sendCode, verifyCode } from "@/lib/commerce/demoService"
import { isEmail } from "@/lib/commerce/validate"

type Stage = "email" | "code"

export function useSignIn(next: string, initialEmail = "") {
  const router = useRouter()
  const signIn = useAuthStore((s) => s.signIn)
  const [stage, setStage] = useState<Stage>("email")
  const [email, setEmail] = useState(initialEmail)
  const [code, setCode] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const submitEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (busy) return
    if (!isEmail(email)) return setError("Enter an email like name@example.com.")
    setError(null); setBusy(true)
    await sendCode(email)
    setBusy(false); setStage("code")
  }

  const submitCode = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    const ok = await verifyCode(code)
    setBusy(false)
    if (!ok) return setError("That code didn't work. Check it, or send a new one.")
    signIn(email)
    router.push(next)
  }

  const resend = async () => {
    setBusy(true); setCode(""); setError(null)
    await sendCode(email)
    setBusy(false)
  }

  const changeEmail = () => { setStage("email"); setCode(""); setError(null) }

  return { stage, email, setEmail, code, setCode: (v: string) => setCode(v.replace(/\D/g, "").slice(0, 6)), error, busy, submitEmail, submitCode, resend, changeEmail }
}
