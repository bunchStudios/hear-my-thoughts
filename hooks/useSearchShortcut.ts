"use client"

import { useEffect } from "react"
import { useSearchStore } from "@/stores/useSearchStore"

/** "/" or Cmd/Ctrl+K opens search, unless the user is typing in a field. */
export function useSearchShortcut() {
  const setOpen = useSearchStore((s) => s.setOpen)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      const typing = t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))
      if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) {
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [setOpen])
}
