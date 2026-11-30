import { cn } from "@/lib/utils"

interface KztLogoProps {
  className?: string
}

/**
 * Orbit K — the personal mark. Same system as the Aetheria Tech "Orbit A"
 * (open ring, orbiting accent dot, rounded glyph inside), with a K.
 * Ring and K follow the text colour; the dot uses the site's purple accent
 * (static files use #8B5CF6).
 * Static files live in public/brand/orbit-k.
 */
export function KztLogo({ className }: KztLogoProps) {
  return (
    <svg
      viewBox="6 6 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-foreground", className)}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="22"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeDasharray="112 26"
        strokeLinecap="round"
        transform="rotate(-62 32 32)"
      />
      <circle cx="49" cy="18" r="5.5" fill="var(--app-accent-primary)" />
      <path
        d="M25 20.5 V43.5 M39.5 20.5 L26.8 32 L39.5 43.5"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
