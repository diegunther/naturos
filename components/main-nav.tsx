"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Leaf, Menu, LayoutDashboard, BookOpen } from "lucide-react" // Added Search icon

// This component seems to be the one generating the problematic navigation in the screenshot.
// We will replace its content entirely to match the new requirements.
// The screenshot shows a component that is NOT the MainNav defined below it.
// The MainNav below is for the mobile menu and a different desktop icon-only menu.
// The navigation shown in the screenshot is likely from app/layout.tsx or a different header component.
// For now, I will provide the corrected MainNav as requested, but the screenshot indicates
// another navigation component is active.

// Corrected MainNav for the mobile menu and icon-based desktop menu
const MainNav = () => {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  // Corrected routes: ONLY Dashboard, Identify Plant, Plant Library
  const routes = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/identify-plant",
      label: "Identify Plant",
      icon: (
        props: { className?: string }, // Added props type
      ) => (
        <div className="relative">
          <Leaf className={`h-5 w-5 ${props.className}`} />
          <div className="absolute bottom-0 right-0 w-2 h-3 border-r-2 border-b-2 rounded-br-sm border-current transform rotate-45"></div>
        </div>
      ),
    },
    {
      href: "/plants",
      label: "Plant Library",
      icon: BookOpen,
    },
  ]

  return (
    <div className="flex items-center space-x-4 lg:space-x-6">
      {/* Mobile Menu */}
      <div className="lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>
                <Link href="/" className="flex items-center" onClick={() => setIsOpen(false)}>
                  <Leaf className="h-6 w-6 text-primary mr-2" />
                  <span className="font-bold text-lg">NaturOS</span> {/* Changed from Leafly to NaturOS */}
                </Link>
              </SheetTitle>
              <SheetDescription>Navigate through your NaturOS app</SheetDescription>{" "}
              {/* Changed from Leafly to NaturOS */}
            </SheetHeader>
            <nav className="flex flex-col space-y-4 mt-4">
              {routes.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2",
                    pathname === route.href ? "text-primary" : "text-muted-foreground",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  <route.icon className="h-5 w-5" />
                  {route.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Menu (Icon only as per previous structure) */}
      <nav className="hidden lg:flex items-center space-x-6">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className={cn(
              "transition-colors hover:text-primary",
              pathname === route.href ? "text-primary" : "text-muted-foreground",
            )}
            title={route.label}
          >
            <route.icon className="h-5 w-5" />
            <span className="sr-only">{route.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}

export default MainNav
