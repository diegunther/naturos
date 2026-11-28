/** Sample readings for the dashboard demo. Nothing here comes from a live device. */

export type Status = "ok" | "warn" | "bad"

export const rooms = ["All rooms", "Living room", "Bedroom", "Kitchen", "Balcony"] as const

export const demoPlants = [
  { key: "monstera", name: "Monstera", room: "Living room", moisture: 63, temp: 22, light: "Bright, indirect", status: "ok" as Status, note: "Healthy" },
  { key: "fiddle", name: "Fiddle leaf fig", room: "Bedroom", moisture: 28, temp: 21, light: "Medium", status: "warn" as Status, note: "Needs water" },
  { key: "snake", name: "Snake plant", room: "Kitchen", moisture: 30, temp: 23, light: "Low", status: "ok" as Status, note: "Healthy" },
  { key: "basil", name: "Basil", room: "Balcony", moisture: 40, temp: 18, light: "Low", status: "bad" as Status, note: "Not enough light" },
]

export const alerts = [
  { plant: "Fiddle leaf fig", title: "Soil is drying out", detail: "Moisture fell from 45% to 28% this week. Water within a day.", when: "2 hours ago", kind: "water" as const },
  { plant: "Basil", title: "Not enough light", detail: "Under 4 hours of direct sun for 3 days. Move it closer to the window.", when: "Yesterday", kind: "light" as const },
  { plant: "Monstera", title: "Check the leaves", detail: "A photo scan flagged possible leaf spots. Take a closer look.", when: "3 days ago", kind: "scan" as const },
]

export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

/** soil moisture, % */
export const moisture = [
  { day: "Mon", monstera: 65, fiddle: 45, snake: 30, basil: 70 },
  { day: "Tue", monstera: 68, fiddle: 42, snake: 30, basil: 65 },
  { day: "Wed", monstera: 70, fiddle: 38, snake: 30, basil: 60 },
  { day: "Thu", monstera: 72, fiddle: 35, snake: 30, basil: 55 },
  { day: "Fri", monstera: 68, fiddle: 32, snake: 30, basil: 50 },
  { day: "Sat", monstera: 65, fiddle: 30, snake: 30, basil: 45 },
  { day: "Sun", monstera: 63, fiddle: 28, snake: 30, basil: 40 },
]

/** air temperature next to the plant, °C */
export const temperature = [
  { day: "Mon", monstera: 22, fiddle: 21, snake: 23, basil: 19 },
  { day: "Tue", monstera: 23, fiddle: 21, snake: 24, basil: 20 },
  { day: "Wed", monstera: 22, fiddle: 20, snake: 23, basil: 18 },
  { day: "Thu", monstera: 21, fiddle: 20, snake: 22, basil: 17 },
  { day: "Fri", monstera: 22, fiddle: 21, snake: 23, basil: 18 },
  { day: "Sat", monstera: 23, fiddle: 22, snake: 24, basil: 19 },
  { day: "Sun", monstera: 22, fiddle: 21, snake: 23, basil: 18 },
]

/** hours of useful light per day, from the solar cell */
export const sunlight = [
  { day: "Mon", monstera: 6, fiddle: 5, snake: 3, basil: 4 },
  { day: "Tue", monstera: 7, fiddle: 5, snake: 3, basil: 4 },
  { day: "Wed", monstera: 5, fiddle: 4, snake: 2, basil: 3 },
  { day: "Thu", monstera: 6, fiddle: 4, snake: 3, basil: 3 },
  { day: "Fri", monstera: 7, fiddle: 5, snake: 3, basil: 3 },
  { day: "Sat", monstera: 8, fiddle: 6, snake: 4, basil: 3 },
  { day: "Sun", monstera: 7, fiddle: 5, snake: 3, basil: 3 },
]

export const series = [
  { key: "monstera", name: "Monstera", color: "hsl(var(--chart-1))", dash: undefined },
  { key: "fiddle", name: "Fiddle leaf fig", color: "hsl(var(--chart-2))", dash: "6 4" },
  { key: "snake", name: "Snake plant", color: "hsl(var(--chart-3))", dash: "2 4" },
  { key: "basil", name: "Basil", color: "hsl(var(--chart-4))", dash: "10 3 2 3" },
] as const
