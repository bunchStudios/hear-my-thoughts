"use client"

import { useParams } from "next/navigation"
import { isLocale, type Locale } from "@/lib/locale"

export function useLocaleParam(): Locale {
  const params = useParams<{ locale: string }>()
  return params?.locale && isLocale(params.locale) ? params.locale : "us"
}
