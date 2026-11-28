import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Caveat } from "next/font/google"
import "@/app/globals.css"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle" // Import the ThemeToggle
import Link from "next/link"
import { Leaf, SearchIcon, MenuIcon } from "lucide-react" // Added MenuIcon
import { Button } from "@/components/ui/button"
import { SiteFooter } from "@/components/site-footer"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet" // For mobile menu
import { Suspense } from "react"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-caveat",
  display: "swap",
})

export const metadata: Metadata = {
  title: "NaturOS - Fostering Plant Connections",
  description:
    "NaturOS uses smart care and embodied interaction to create meaningful, intuitive relationships with plants.",
    generator: 'v0.dev'
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
}

// Corrected Navigation Links for both desktop and mobile
const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/identify-plant", label: "Identify Plant" },
  { href: "/plants", label: "Plant Library" },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased", inter.variable, caveat.variable)}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="flex flex-col min-h-screen">
            <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                  <Leaf className="h-7 w-7 text-primary" />
                  {/* Ensure font-handwritten is applied if that's the style for NaturOS logo text */}
                  <span className="font-bold text-xl text-foreground font-handwritten">NaturOS</span>
                </Link>

                {/* Desktop Navigation - Corrected Links */}
                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <div className="flex items-center space-x-2">
                  <ThemeToggle /> {/* Added ThemeToggle button */}
                  <Button variant="ghost" size="icon" aria-label="Search" className="hidden md:inline-flex">
                    <SearchIcon className="h-5 w-5" />
                  </Button>
                  <Button asChild variant="outline" className="hidden md:inline-flex">
                    <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                      View on GitHub
                    </Link>
                  </Button>
                  {/* Mobile Navigation Trigger */}
                  <div className="md:hidden">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MenuIcon className="h-6 w-6" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="left" className="w-[280px] sm:w-[320px]">
                        <div className="p-6">
                          <Link href="/" className="flex items-center space-x-2 mb-8">
                            <Leaf className="h-7 w-7 text-primary" />
                            <span className="text-3xl font-bold text-primary font-handwritten">NaturOS</span>
                          </Link>
                          <nav className="flex flex-col space-y-3">
                            {navLinks.map(
                              (
                                link, // Using corrected navLinks for mobile too
                              ) => (
                                <SheetClose key={link.href} asChild>
                                  <Link
                                    href={link.href}
                                    className="text-lg text-muted-foreground hover:text-primary transition-colors py-2"
                                  >
                                    {link.label}
                                  </Link>
                                </SheetClose>
                              ),
                            )}
                            <SheetClose asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Search"
                                className="w-full mt-4 justify-start px-0"
                              >
                                <SearchIcon className="h-5 w-5 mr-2" /> Search
                              </Button>
                            </SheetClose>
                            <SheetClose asChild>
                              <Button variant="outline" asChild className="w-full mt-2">
                                <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                                  View on GitHub
                                </Link>
                              </Button>
                            </SheetClose>
                          </nav>
                        </div>
                      </SheetContent>
                    </Sheet>
                  </div>
                </div>
              </div>
            </header>
            <main className="flex-1">
              <Suspense>{children}</Suspense>
            </main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      {/* v0 – built-with badge */}
  <div dangerouslySetInnerHTML={{ __html: `<div id="v0-built-with-button-d9ad8a50-8c3e-417a-bc93-c5ea27f54865" style="
border: 1px solid hsl(0deg 0% 100% / 12%);
position: fixed;
bottom: 24px;
right: 24px;
z-index: 1000;
background: #121212;
color: white;
padding: 8px 12px;
border-radius: 8px;
font-weight: 400;
font-size: 14px;
box-shadow: 0 2px 8px rgba(0,0,0,0.12);
letter-spacing: 0.02em;
transition: all 0.2s;
display: flex;
align-items: center;
gap: 4px;
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
">
<a
  href="https://v0.dev/chat/api/open/built-with-v0/b_jqR1RpvWoqR"
  target="_blank"
  rel="noopener noreferrer"
  style="
    color: inherit;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 4px;
  "
>
  Built with
  <svg
    fill="currentColor"
    viewBox="0 0 40 20"
    xmlns="http://www.w3.org/2000/svg"
    style="width: 20px; height: 20px;"
  >
    <path d="M23.3919 0H32.9188C36.7819 0 39.9136 3.13165 39.9136 6.99475V16.0805H36.0006V6.99475C36.0006 6.90167 35.9969 6.80925 35.9898 6.71766L26.4628 16.079C26.4949 16.08 26.5272 16.0805 26.5595 16.0805H36.0006V19.7762H26.5595C22.6964 19.7762 19.4788 16.6139 19.4788 12.7508V3.68923H23.3919V12.7508C23.3919 12.9253 23.4054 13.0977 23.4316 13.2668L33.1682 3.6995C33.0861 3.6927 33.003 3.68923 32.9188 3.68923H23.3919V0Z" />
    <path d="M13.7688 19.0956L0 3.68759H5.53933L13.6231 12.7337V3.68759H17.7535V17.5746C17.7535 19.6705 15.1654 20.6584 13.7688 19.0956Z" />
  </svg>
</a>

<button
  onclick="document.getElementById('v0-built-with-button-d9ad8a50-8c3e-417a-bc93-c5ea27f54865').style.display='none'"
  onmouseenter="this.style.opacity='1'"
  onmouseleave="this.style.opacity='0.7'"
  style="
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    padding: 2px;
    margin-left: 4px;
    border-radius: 2px;
    display: flex;
    align-items: center;
    opacity: 0.7;
    transition: opacity 0.2s;
    transform: translateZ(0);
  "
  aria-label="Close"
>
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>
</button>

<span style="
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
">
  v0
</span>
</div>` }} />
</body>
    </html>
  )
}
