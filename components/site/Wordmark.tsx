import { Mascot } from "@/components/art/Mascot"
import { cn } from "@/lib/utils"

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <Mascot className="h-7 w-auto sm:h-10" />
      <span className="whitespace-nowrap font-hand text-lg font-extrabold sm:text-[1.6rem]">hear my thoughts</span>
    </span>
  )
}
