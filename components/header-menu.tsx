"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, Home, LayoutDashboard, BookOpen, Leaf } from "lucide-react"

const routes = [
  {
    href: "/",
    label: "Home",
    icon: Home,
  },
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/plants",
    label: "Plant Library",
    icon: BookOpen,
  },
  {
    href: "/identify-plant",
    label: "Identify Plant",
    icon: (props) => (
      <div className="relative">
        <Leaf className={`h-4 w-4 ${props.className}`} />
        <div className="absolute bottom-0 right-0 w-1.5 h-2 border-r-2 border-b-2 rounded-br-sm border-current transform rotate-45"></div>
      </div>
    ),
  },
]

export function HeaderMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {routes.map((route) => (
          <DropdownMenuItem key={route.href} asChild>
            <Link href={route.href} className="flex items-center">
              <route.icon className="mr-2 h-4 w-4" />
              <span>{route.label}</span>
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
