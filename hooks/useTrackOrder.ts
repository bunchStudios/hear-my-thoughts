"use client"

import { useState, type FormEvent } from "react"
import { useOrderStore } from "@/stores/useOrderStore"
import type { Order } from "@/lib/commerce/types"

export function useTrackOrder() {
  const orders = useOrderStore((s) => s.orders)
  const [number, setNumber] = useState("")
  const [email, setEmail] = useState("")
  const [found, setFound] = useState<Order | null>(null)
  const [error, setError] = useState<string | null>(null)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const n = number.trim().toUpperCase()
    const m = email.trim().toLowerCase()
    const order = orders.find((o) => o.number === n && o.contact.email === m) ?? null
    setFound(order)
    setError(order ? null : "We couldn't find that order. Check the number in your confirmation email.")
  }

  return { number, setNumber, email, setEmail, found, error, submit }
}
