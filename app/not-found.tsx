import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-medium md:text-5xl">This page hasn&apos;t sprouted</h1>
      <p className="prose-body mt-4 max-w-md">The link may be old, or the page has moved.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link href="/">Back to home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/plants">Browse the plant library</Link>
        </Button>
      </div>
    </div>
  )
}
