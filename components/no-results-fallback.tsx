"use client"

import { AlertTriangle, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface NoResultsFallbackProps {
  onTryAgain: () => void
}

export function NoResultsFallback({ onTryAgain }: NoResultsFallbackProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <AlertTriangle className="h-12 w-12 text-amber-500 mb-4" />
      <h3 className="text-xl font-semibold text-foreground mb-2 font-handwritten">Hmm, a little shy?</h3>
      <p className="text-muted-foreground mb-6 max-w-md">
        Our plant detectives couldn't quite spot this one! Perhaps try a different angle, a clearer photo, or another
        part of your green buddy?
      </p>

      <div className="grid gap-6 max-w-md mx-auto">
        <div className="bg-card rounded-lg p-4">
          <h4 className="font-medium text-foreground mb-2 flex items-center font-handwritten text-lg">
            <Leaf className="h-4 w-4 mr-2 text-primary" />
            Tips for better identification
          </h4>
          <ul className="text-sm text-muted-foreground space-y-2 text-left list-disc list-inside">
            <li>Take a close-up photo of the leaves or flowers</li>
            <li>Ensure good lighting conditions</li>
            <li>Include distinctive features of the plant</li>
            <li>Avoid blurry or dark images</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={onTryAgain} className="flex-1">
            Try Again
          </Button>
          <Button variant="outline" className="flex-1" asChild>
            <Link href="/plants">Browse Plant Library</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
