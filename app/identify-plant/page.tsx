import type { Metadata } from "next"
import Link from "next/link"
import { Camera, ExternalLink, Info, ListChecks, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Identify a plant",
  description:
    "How NaturOS identifies plants from a photo using Pl@ntNet, and where you can try plant identification yourself.",
}

const steps = [
  {
    icon: Camera,
    title: "Take a photo",
    text: "A close-up of one part of the plant: a leaf, a flower, a fruit or the bark. Daylight and a plain background help.",
  },
  {
    icon: Sparkles,
    title: "Pl@ntNet compares it",
    text: "The photo is matched against millions of verified observations from a citizen-science network covering tens of thousands of species.",
  },
  {
    icon: ListChecks,
    title: "You get the three best guesses",
    text: "Each with its common and scientific name, a confidence score, a reference photo and a link to learn more on GBIF.",
  },
]

export default function IdentifyPlantPage() {
  return (
    <div className="container max-w-3xl py-10 md:py-14">
      <p className="eyebrow mb-3">Identify a plant</p>
      <h1 className="text-4xl font-medium md:text-5xl">What plant is this?</h1>
      <p className="prose-body mt-4">
        In the NaturOS platform you can photograph a plant and get its most likely species, so the device knows what
        care to expect. The identification is done by{" "}
        <a href="https://plantnet.org/en/" className="font-medium text-primary underline underline-offset-4">
          Pl@ntNet
        </a>
        .
      </p>

      <div className="mt-8 flex items-start gap-3 rounded-xl border border-ochre/40 bg-warn-bg/60 p-4 text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-warn" aria-hidden="true" />
        <p>
          <strong className="font-semibold">Live identification is switched off on this site.</strong> This version
          is a static showcase, and identifying plants needs a small server to keep the Pl@ntNet API key private. You
          can try the same technology for free on Pl@ntNet&apos;s own website or app.
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-medium md:text-3xl">How it works</h2>
      <ol className="mt-6 space-y-4">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="flex gap-4 rounded-xl border border-border bg-card p-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-sans text-lg font-semibold">
                <span className="sr-only">Step {i + 1}: </span>
                {title}
              </h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <a href="https://identify.plantnet.org/">
            Identify a plant on Pl@ntNet <ExternalLink aria-hidden="true" />
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/plants">Browse the plant library</Link>
        </Button>
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        Results from photo identification are suggestions. Always double-check before eating a plant or deciding
        it&apos;s safe for pets.
      </p>
    </div>
  )
}
