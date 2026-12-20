"use client"

import { usePathname, useRouter } from "next/navigation"
import type { Locale } from "@/lib/locale"

export function useSwitchLocale() {
  const router = useRouter()
  const pathname = usePathname()
  return (next: Locale) => {
    document.cookie = `hmt-locale=${next}; path=/; max-age=31536000; samesite=lax`
    const rest = pathname.split("/").slice(2).join("/")
    router.push(`/${next}${rest ? `/${rest}` : ""}`)
  }
}
