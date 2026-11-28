"use client"

import { useState } from "react"
import Link from "next/link"
import { Camera, Droplets, Info, Leaf, Sun, Thermometer } from "lucide-react"
import { alerts, demoPlants, moisture, rooms, sunlight, temperature } from "@/lib/demo-data"
import { ReadingChart } from "@/components/reading-chart"
import { StatusBadge } from "@/components/status-badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const alertIcon = { water: Droplets, light: Sun, scan: Camera }

function Stat({ icon: Icon, label, value, hint }: { icon: typeof Leaf; label: string; value: string; hint: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between text-sm font-medium text-muted-foreground">
        <span>{label}</span>
        <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
      </div>
      <p className="mt-2 font-display text-3xl tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  )
}

export function Dashboard() {
  const [room, setRoom] = useState<(typeof rooms)[number]>("All rooms")
  const plants = room === "All rooms" ? demoPlants : demoPlants.filter((p) => p.room === room)
  const avg = (k: "moisture" | "temp") =>
    plants.length ? Math.round(plants.reduce((s, p) => s + p[k], 0) / plants.length) : 0
  const needsCare = plants.filter((p) => p.status !== "ok").length

  return (
    <div className="container py-10 md:py-14">
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-ochre/40 bg-warn-bg/60 p-4 text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-warn" aria-hidden="true" />
        <p>
          <strong className="font-semibold">This is a demo with sample data.</strong> It shows what the NaturOS web
          platform looks like when four devices are connected. No real device is reporting here.
        </p>
      </div>

      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-4xl font-medium md:text-5xl">Your plants</h1>
          <p className="mt-2 text-muted-foreground">How your plants have been doing this week.</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="room" className="text-sm font-medium">
            Room
          </label>
          <select
            id="room"
            value={room}
            onChange={(e) => setRoom(e.target.value as (typeof rooms)[number])}
            className="h-10 min-w-[12rem] rounded-md border border-input bg-card px-3 text-sm"
          >
            {rooms.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>

      <section aria-label="Summary" aria-live="polite">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat icon={Leaf} label="Connected devices" value={String(plants.length)} hint={needsCare ? `${needsCare} need attention` : "All doing well"} />
          <Stat icon={Droplets} label="Average soil moisture" value={`${avg("moisture")}%`} hint="Most houseplants like 40–60%" />
          <Stat icon={Thermometer} label="Average temperature" value={`${avg("temp")} °C`} hint="18–27 °C suits most houseplants" />
          <Stat
            icon={Sun}
            label="Plants in low light"
            value={String(plants.filter((p) => p.light === "Low").length)}
            hint="Measured by each device's solar cell"
          />
        </div>
      </section>

      <Tabs defaultValue="overview" className="mt-10">
        <TabsList className="h-auto flex-wrap justify-start">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="moisture">Moisture</TabsTrigger>
          <TabsTrigger value="temperature">Temperature</TabsTrigger>
          <TabsTrigger value="sunlight">Light</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <section aria-labelledby="plants-heading" className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
              <h2 id="plants-heading" className="text-2xl font-medium">Plants</h2>
              <p className="text-sm text-muted-foreground">Latest reading from each device</p>
              {plants.length === 0 ? (
                <p className="mt-6 text-muted-foreground">No devices in this room yet.</p>
              ) : (
                <ul className="mt-4 divide-y divide-border">
                  {plants.map((p) => (
                    <li key={p.key} className="flex flex-wrap items-center justify-between gap-3 py-4">
                      <div className="flex items-center gap-4">
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-primary">
                          <Leaf className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-semibold">{p.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {p.room} · {p.moisture}% moisture · {p.temp} °C
                          </p>
                        </div>
                      </div>
                      <StatusBadge status={p.status}>{p.note}</StatusBadge>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section aria-labelledby="alerts-heading" className="rounded-xl border border-border bg-card p-6">
              <h2 id="alerts-heading" className="text-2xl font-medium">Care alerts</h2>
              <p className="text-sm text-muted-foreground">On the device, these arrive as a pulse or a sound.</p>
              <ul className="mt-4 divide-y divide-border">
                {alerts.map((a) => {
                  const Icon = alertIcon[a.kind]
                  return (
                    <li key={a.title} className="flex gap-3 py-4">
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">
                          {a.plant}: {a.title}
                        </p>
                        <p className="text-sm text-muted-foreground">{a.detail}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{a.when}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <Link href="/identify-plant" className="mt-2 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline">
                How photo scans work
              </Link>
            </section>
          </div>
        </TabsContent>

        <TabsContent value="moisture" className="mt-6 rounded-xl border border-border bg-card p-6">
          <h2 className="text-2xl font-medium">Soil moisture</h2>
          <p className="mb-6 text-sm text-muted-foreground">
            Last 7 days. The fiddle leaf fig has been drying out steadily; the snake plant likes it dry.
          </p>
          <ReadingChart data={moisture} unit="%" caption="Soil moisture per plant over the last 7 days, in percent" />
        </TabsContent>

        <TabsContent value="temperature" className="mt-6 rounded-xl border border-border bg-card p-6">
          <h2 className="text-2xl font-medium">Temperature</h2>
          <p className="mb-6 text-sm text-muted-foreground">Last 7 days. The balcony basil runs coolest.</p>
          <ReadingChart data={temperature} unit=" °C" caption="Temperature next to each plant over the last 7 days, in degrees Celsius" />
        </TabsContent>

        <TabsContent value="sunlight" className="mt-6 rounded-xl border border-border bg-card p-6">
          <h2 className="text-2xl font-medium">Light</h2>
          <p className="mb-6 text-sm text-muted-foreground">Hours of useful light per day, measured by each device&apos;s solar cell.</p>
          <ReadingChart data={sunlight} unit=" h" caption="Hours of useful light per plant over the last 7 days" />
        </TabsContent>
      </Tabs>
    </div>
  )
}
