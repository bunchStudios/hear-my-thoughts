import { NextResponse, type NextRequest } from "next/server"
import { EU_COUNTRIES, isLocale, type Locale } from "@/lib/locale"

/** Sends "/" (and any path without a locale) to /in, /us or /eu: saved choice first, then country. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const first = pathname.split("/")[1] ?? ""
  if (isLocale(first)) return NextResponse.next()

  const saved = request.cookies.get("hmt-locale")?.value
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase()
  const locale: Locale =
    saved && isLocale(saved) ? saved : country === "IN" ? "in" : country && EU_COUNTRIES.has(country) ? "eu" : "us"

  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
}
