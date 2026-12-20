import { Mascot } from "@/components/art/Mascot"

export function Wordmark() {
  return (
    <span className="flex items-center gap-2">
      <Mascot className="h-6 w-auto sm:h-7" />
      <span className="font-heading text-base sm:text-[1.15rem] whitespace-nowrap font-bold tracking-tight">hear my thoughts</span>
    </span>
  )
}
