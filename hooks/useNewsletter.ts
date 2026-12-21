"use client"

import { useState, type FormEvent } from "react"

/** Front-end only for now: no list provider is connected yet. */
export function useNewsletter() {
  const [status, setStatus] = useState<"idle" | "done">("idle")
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("done")
  }
  return { status, onSubmit }
}
