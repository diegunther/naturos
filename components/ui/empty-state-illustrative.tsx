"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import type React from "react"

interface EmptyStateIllustrativeProps {
  title: string
  message: string
  imageSrc?: string // Optional: if you have a specific SVG or image
  imageQuery?: string // For generating a placeholder
  actionButtonText?: string
  onActionClick?: () => void
  children?: React.ReactNode
}

export function EmptyStateIllustrative({
  title,
  message,
  imageSrc,
  imageQuery = "cute empty plant pot with a thought bubble showing a sprout",
  actionButtonText,
  onActionClick,
  children,
}: EmptyStateIllustrativeProps) {
  const displayImage = imageSrc || `/placeholder.svg?height=150&width=150&query=${encodeURIComponent(imageQuery)}`

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-secondary/50 rounded-lg shadow-soft-sm">
      <div className="relative h-36 w-36 mb-6">
        <Image src={displayImage || "/placeholder.svg"} alt={title} fill className="object-contain" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2 font-handwritten">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-sm">{message}</p>
      {actionButtonText && onActionClick && (
        <Button onClick={onActionClick} variant="default" size="lg" className="mb-4">
          {actionButtonText}
        </Button>
      )}
      {children}
    </div>
  )
}
