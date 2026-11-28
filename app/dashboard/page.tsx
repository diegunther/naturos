import type { Metadata } from "next"
import { Dashboard } from "./dashboard"

export const metadata: Metadata = {
  title: "Dashboard demo",
  description: "A demo of the NaturOS dashboard: soil moisture, temperature and light for four plants, with care alerts.",
}

export default function DashboardPage() {
  return <Dashboard />
}
