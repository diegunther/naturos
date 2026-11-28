"use client"

import { Leaf } from "lucide-react"
import { useState, useEffect } from "react"

export function SplashScreen() {
  const [show, setShow] = useState(true)
  const [animationStep, setAnimationStep] = useState(0) // 0: seed, 1: sprout, 2: small leaf

  useEffect(() => {
    const mainTimer = setTimeout(() => setShow(false), 3000) // Total splash screen time

    const step1Timer = setTimeout(() => setAnimationStep(1), 500) // Seed to Sprout
    const step2Timer = setTimeout(() => setAnimationStep(2), 1200) // Sprout to Leaf

    return () => {
      clearTimeout(mainTimer)
      clearTimeout(step1Timer)
      clearTimeout(step2Timer)
    }
  }, [])

  if (!show) return null

  return (
    <div className="fixed inset-0 bg-background flex flex-col items-center justify-center z-50 animate-fadeIn">
      <div className="text-center">
        {animationStep === 0 && (
          <div className="w-8 h-5 bg-yellow-700/50 rounded-full animate-sprout opacity-0">
            {" "}
            {/* Seed */}
            <span className="sr-only">Loading seed</span>
          </div>
        )}
        {animationStep === 1 && (
          <div className="animate-sprout opacity-0">
            {" "}
            {/* Sprout */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 20h10" />
              <path d="M12 20V4" />
              <path d="M12 4h.01" />
              <path d="M4 12c0-4.4 3.6-8 8-8" />
              <path d="M12 12c0-4.4-3.6-8-8-8" />
            </svg>
            <span className="sr-only">Sprouting...</span>
          </div>
        )}
        {animationStep >= 2 && (
          <Leaf
            className="h-20 w-20 text-primary mx-auto mb-4 animate-sprout opacity-0"
            style={{ animationDelay: "0.1s" }}
          />
        )}
        <h1
          className="text-4xl font-bold text-primary-foreground font-handwritten mt-4 animate-fadeIn"
          style={{ animationDelay: "1.5s" }}
        >
          Leafly
        </h1>
        <p className="text-muted-foreground text-sm animate-fadeIn" style={{ animationDelay: "1.8s" }}>
          Nurturing your green friends...
        </p>
      </div>
    </div>
  )
}
