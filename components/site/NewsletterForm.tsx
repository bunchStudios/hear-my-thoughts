"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useNewsletter } from "@/hooks/useNewsletter"
import { STORE_OPEN } from "@/lib/flags"

export function NewsletterForm() {
  const { status, onSubmit } = useNewsletter()
  if (!STORE_OPEN) return <p className="font-hand text-base font-bold text-doodle-yellow">the shop opens soon!</p>
  if (status === "done") {
    return <p className="font-hand text-base font-bold text-doodle-yellow">noted! [Newsletter provider not connected yet.]</p>
  }
  return (
    <form onSubmit={onSubmit} className="mt-2 flex flex-col gap-2">
      <Label htmlFor="newsletter-email" className="text-sm font-normal text-primary-foreground/75">Get new launches in your inbox</Label>
      <div className="flex gap-2">
        <Input id="newsletter-email" type="email" required placeholder="you@email.com" className="h-11 rounded-full border-primary-foreground/60 bg-transparent px-4 text-primary-foreground placeholder:text-primary-foreground/50" />
        <Button type="submit" className="h-11">Join</Button>
      </div>
    </form>
  )
}
