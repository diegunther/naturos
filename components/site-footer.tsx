import Link from "next/link"
import { site } from "@/lib/site"
import { Wordmark } from "@/components/logo"

const columns = [
  {
    title: "The project",
    links: [
      { href: "/#story", label: "The story" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#process", label: "Process" },
      { href: "/#ethics", label: "Ethics & accessibility" },
    ],
  },
  {
    title: "Try it",
    links: [
      { href: "/dashboard", label: "Dashboard demo" },
      { href: "/identify-plant", label: "Identify a plant" },
      { href: "/plants", label: "Plant library" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { href: site.caseStudy, label: "Full case study" },
      { href: site.links.github, label: "GitHub" },
      { href: site.links.linkedin, label: "LinkedIn" },
      { href: `mailto:${site.email}`, label: site.email },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div className="space-y-4">
          <Wordmark />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            A plant-care device and web platform that make looking after plants feel physical again.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-4 font-sans text-sm font-semibold text-foreground">{col.title}</h2>
              <ul className="space-y-3 text-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("/") ? (
                      <Link href={link.href} className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className="break-all text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} <a href={site.author.url} className="underline-offset-4 hover:underline">{site.author.name}</a>. A research-through-design project.
          </p>
          <p>Illustrations made with generative AI under creative direction.</p>
        </div>
      </div>
    </footer>
  )
}
