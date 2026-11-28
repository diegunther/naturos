"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function PricingRequestForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    // Here you would typically send the form data to your server
    await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulating API call
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-4">
        <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
        <p>We've received your request and will be in touch soon with pricing information.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Input placeholder="First Name" required />
        <Input placeholder="Last Name" required />
      </div>
      <Input type="email" placeholder="Email Address" required />
      <Input placeholder="Organization" required />
      <Select required>
        <SelectTrigger>
          <SelectValue placeholder="Type of Organization" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="education">Educational Institution</SelectItem>
          <SelectItem value="business">Business</SelectItem>
          <SelectItem value="non-profit">Non-Profit</SelectItem>
          <SelectItem value="government">Government</SelectItem>
          <SelectItem value="other">Other</SelectItem>
        </SelectContent>
      </Select>
      <Textarea placeholder="Tell us about your project or needs" required />
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Request Pricing"}
      </Button>
    </form>
  )
}
