import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react"
import type { Status } from "@/lib/demo-data"
import { cn } from "@/lib/utils"

const styles: Record<Status, { cls: string; Icon: typeof CheckCircle2 }> = {
  ok: { cls: "bg-ok-bg text-ok", Icon: CheckCircle2 },
  warn: { cls: "bg-warn-bg text-warn", Icon: AlertTriangle },
  bad: { cls: "bg-bad-bg text-bad", Icon: XCircle },
}

/** Status is carried by the icon shape and the text as well as colour, so it reads without colour vision. */
export function StatusBadge({ status, children }: { status: Status; children: React.ReactNode }) {
  const { cls, Icon } = styles[status]
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", cls)}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {children}
    </span>
  )
}
