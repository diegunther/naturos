import type React from "react"
import { ThemeToggle } from "./ThemeToggle"
import { useTheme } from "../contexts/ThemeContext"

export function Layout({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme()

  return (
    <div className={theme}>
      <header>
        {/* Your existing header content */}
        <ThemeToggle />
      </header>
      <main>{children}</main>
      {/* Your footer */}
    </div>
  )
}
