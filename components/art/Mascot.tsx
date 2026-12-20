import { cn } from "@/lib/utils"

export type MascotPose = "idle" | "sleep" | "parcel" | "cheer"

/** Draft mascot ("Desk buddy" direction). To be redrawn by an illustrator before launch. */
export function Mascot({ pose = "idle", className, title }: { pose?: MascotPose; className?: string; title?: string }) {
  const eyesClosed = pose === "sleep"
  return (
    <svg
      viewBox="0 0 220 200"
      className={cn("text-foreground", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <path d="M168 112 C190 104 198 124 186 140 C180 148 184 156 192 158" stroke="var(--accent)" strokeWidth={9} />
      <path d="M146 150 L146 176" strokeWidth={12} />
      <path d="M128 152 L128 178" strokeWidth={12} />
      <ellipse cx="128" cy="128" rx="48" ry="34" fill="var(--background)" />
      <path d="M100 152 L100 178" strokeWidth={12} />
      <path d={pose === "cheer" ? "M84 146 L70 128" : "M84 148 L84 176"} strokeWidth={12} />
      <path d="M86 122 C78 100 74 86 76 72 L104 70 C104 86 108 100 118 114" fill="var(--background)" />
      <path d="M100 46 C112 52 114 64 108 70 C116 78 114 92 106 98 C112 106 110 116 104 120" stroke="var(--accent)" strokeWidth={10} />
      <path d="M70 50 C84 40 104 44 106 62 C108 76 98 84 86 88 L60 98 C44 104 30 96 32 84 C34 72 50 64 70 50 Z" fill="var(--background)" />
      <path d="M80 46 L84 28 L94 44" fill="var(--background)" />
      {eyesClosed ? (
        <path d="M74 64 C77 68 82 68 85 64" strokeWidth={4} />
      ) : (
        <circle cx="80" cy="64" r="4.5" fill="currentColor" stroke="none" />
      )}
      <circle cx="42" cy="84" r="2.8" fill="currentColor" stroke="none" />
      <path d={pose === "cheer" ? "M46 92 C54 100 62 96 66 88" : "M48 94 C54 96 60 94 64 90"} strokeWidth={4} />
      <circle cx="92" cy="74" r="5" fill="var(--accent)" stroke="none" opacity={0.35} />
      {pose === "sleep" && (
        <g strokeWidth={3.5}>
          <path d="M112 22 h12 l-12 14 h12" />
          <path d="M132 8 h9 l-9 10 h9" />
        </g>
      )}
      {pose === "parcel" && (
        <g>
          <rect x="108" y="66" width="46" height="36" rx="3" fill="var(--surface-sunk)" />
          <path d="M108 78 h46 M131 66 v12" strokeWidth={4} />
          <path d="M120 92 h12" stroke="var(--accent)" strokeWidth={4} />
        </g>
      )}
      {pose === "cheer" && (
        <g stroke="var(--accent)" strokeWidth={4}>
          <path d="M54 112 l-8 6 M60 120 l-4 9 M48 104 l-10 1" />
        </g>
      )}
    </svg>
  )
}
