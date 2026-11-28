import type { Metadata } from "next"
import { Library } from "./library"

export const metadata: Metadata = {
  title: "Plant library",
  description: "Care basics for common houseplants and herbs: light, water, temperature and whether each is safe for cats and dogs.",
}

export default function PlantsPage() {
  return (
    <div className="container py-10 md:py-14">
      <p className="eyebrow mb-3">Plant library</p>
      <h1 className="text-4xl font-medium md:text-5xl">Care basics, plant by plant</h1>
      <p className="prose-body mt-4 max-w-2xl">
        Light, water and temperature for common houseplants and herbs, plus whether they&apos;re safe around cats and
        dogs. NaturOS uses ranges like these to decide when to nudge you.
      </p>
      <Library />
    </div>
  )
}
