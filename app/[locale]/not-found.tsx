import Link from "next/link"
import { Mascot } from "@/components/art/Mascot"

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center gap-5 py-28 text-center">
      <Mascot pose="sleep" className="w-44" />
      <h1 className="text-5xl font-bold">This page wandered off.</h1>
      <p className="text-muted-foreground">It may not be built yet, or the link is wrong.</p>
      <Link href="/" className="font-medium underline underline-offset-4">Back to the shop</Link>
    </div>
  )
}
