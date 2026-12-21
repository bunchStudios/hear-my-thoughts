"use client"

import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSearchStore } from "@/stores/useSearchStore"
import { cn } from "@/lib/utils"

export function SearchButton({ className }: { className?: string }) {
  const setOpen = useSearchStore((s) => s.setOpen)
  return (
    <Button variant="ghost" size="icon" aria-label="Search products" onClick={() => setOpen(true)} className={cn("rounded-full hover:bg-lilac", className)}>
      <Search className="size-5" />
    </Button>
  )
}
