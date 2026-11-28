import { cn } from "@/lib/utils"

/** The NaturOS device mark: a soft rounded body with two soil probes and a sprout. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("h-7 w-7", className)} fill="none">
      <path d="M16 9c0-3 2-5.5 5.5-6-0.3 3.4-2.4 5.6-5.5 6Z" fill="currentColor" opacity=".55" />
      <path d="M16 9c0-2.4-1.7-4.4-4.5-4.8.3 2.7 2 4.5 4.5 4.8Z" fill="currentColor" opacity=".8" />
      <rect x="8.5" y="9" width="15" height="15" rx="4" stroke="currentColor" strokeWidth="2" />
      <rect x="12.5" y="12.5" width="7" height="4.5" rx="1" fill="currentColor" opacity=".35" />
      <path d="M13 24v5M19 24v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-primary", className)}>
      <LogoMark />
      <span className="font-handwritten text-2xl font-bold leading-none">NaturOS</span>
    </span>
  )
}
