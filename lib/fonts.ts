import localFont from "next/font/local"

export const bricolage = localFont({
  src: "../app/fonts/BricolageGrotesque.ttf",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
})

export const geist = localFont({
  src: "../app/fonts/Geist.ttf",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
})

export const geistMono = localFont({
  src: "../app/fonts/GeistMono.ttf",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
})

export const shantell = localFont({
  src: "../app/fonts/ShantellSans.woff2",
  variable: "--font-shantell",
  weight: "300 800",
  display: "swap",
})
