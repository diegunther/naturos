import { Loader2 } from "lucide-react"

export function DiagnosisLoading() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
      <h3 className="text-xl font-semibold mb-2">Analyzing Your Plant</h3>
      <p className="text-muted-foreground max-w-md text-center">
        Our AI is examining the image to identify your plant and assess its health. This may take a moment...
      </p>
    </div>
  )
}
