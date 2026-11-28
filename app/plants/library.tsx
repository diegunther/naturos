"use client"

import { useMemo, useState } from "react"
import { Droplets, Lightbulb, PawPrint, Search, Sun, Thermometer } from "lucide-react"
import { categories, plants, toF, type Category } from "@/lib/plants"
import { cn } from "@/lib/utils"

export function Library() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<Category | "All">("All")
  const [petSafeOnly, setPetSafeOnly] = useState(false)

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return plants.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!petSafeOnly || p.petSafe) &&
        (!q || p.name.toLowerCase().includes(q) || p.scientificName.toLowerCase().includes(q)),
    )
  }, [query, category, petSafeOnly])

  return (
    <>
      <div role="search" className="mt-10 space-y-5 rounded-2xl border border-border bg-card p-5 md:p-6">
        <div>
          <label htmlFor="plant-search" className="mb-2 block text-sm font-semibold">
            Search by name
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              id="plant-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. monstera or Ficus"
              className="h-11 w-full rounded-md border border-input bg-background pl-10 pr-3"
            />
          </div>
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
            {(["All", ...categories] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full border border-input px-4 py-1.5 text-sm font-medium transition-colors hover:bg-accent",
                  "aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={petSafeOnly}
              onChange={(e) => setPetSafeOnly(e.target.checked)}
              className="h-4 w-4 accent-[hsl(var(--primary))]"
            />
            Only show pet-safe plants
          </label>
        </div>
      </div>

      <p role="status" className="mt-6 text-sm text-muted-foreground">
        Showing {shown.length} of {plants.length} plants
      </p>

      {shown.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-input p-10 text-center">
          <p className="font-medium">No plants match those filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("")
              setCategory("All")
              setPetSafeOnly(false)
            }}
            className="mt-3 text-sm font-semibold text-primary underline underline-offset-4"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <li key={p.slug} className="flex flex-col rounded-xl border border-border bg-card p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-medium">{p.name}</h2>
                  <p className="text-sm italic text-muted-foreground">{p.scientificName}</p>
                </div>
                <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                  {p.category}
                </span>
              </div>
              <p className="mt-3 text-muted-foreground">{p.description}</p>

              <dl className="mt-5 space-y-2.5 text-sm">
                <div className="flex gap-3">
                  <dt className="flex w-24 shrink-0 items-center gap-2 font-semibold">
                    <Sun className="h-4 w-4 text-ochre" aria-hidden="true" /> Light
                  </dt>
                  <dd className="text-muted-foreground">{p.light}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex w-24 shrink-0 items-center gap-2 font-semibold">
                    <Droplets className="h-4 w-4 text-chart-2" aria-hidden="true" /> Water
                  </dt>
                  <dd className="text-muted-foreground">{p.water}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex w-24 shrink-0 items-center gap-2 font-semibold">
                    <Thermometer className="h-4 w-4 text-bad" aria-hidden="true" /> Temp
                  </dt>
                  <dd className="tabular-nums text-muted-foreground">
                    {p.tempC[0]}–{p.tempC[1]} °C ({toF(p.tempC[0])}–{toF(p.tempC[1])} °F)
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex w-24 shrink-0 items-center gap-2 font-semibold">
                    <PawPrint className="h-4 w-4 text-primary" aria-hidden="true" /> Pets
                  </dt>
                  <dd className={p.petSafe ? "text-ok" : "font-medium text-bad"}>{p.petNote}</dd>
                </div>
              </dl>

              <p className="mt-5 flex gap-2 rounded-lg bg-muted p-3 text-sm">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="sr-only">Tip: </span>
                  {p.tip}
                </span>
              </p>
              <p className="mt-4 text-xs font-medium text-muted-foreground">Care level: {p.difficulty}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
