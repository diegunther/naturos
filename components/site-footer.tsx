import Link from "next/link"
import { Leaf, Github, Linkedin, Mail } from "lucide-react"

const footerNavs = [
  {
    title: "Project",
    items: [
      { href: "/#journey", label: "The Journey" },
      { href: "/#project", label: "The Project" },
      { href: "/#process", label: "The Process" },
    ],
  },
  {
    title: "Results",
    items: [
      { href: "/#outcome", label: "The Outcome" },
      { href: "/#vision", label: "The Vision" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Team",
    items: [{ label: "Diego Günther" }, { label: "Bishrant" }, { label: "Danni" }],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-card border-t border-border/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-primary" />
              <span className="text-4xl font-bold text-primary font-handwritten">NaturOS</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              An IoT system fostering deeper, intuitive connections between people and plants.
            </p>
            <div className="flex space-x-3 pt-2">
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                <Github className="h-5 w-5" /> <span className="sr-only">GitHub</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                {" "}
                {/* Replace # with actual LinkedIn URL */}
                <Linkedin className="h-5 w-5" /> <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-primary">
                <Mail className="h-5 w-5" /> <span className="sr-only">Email</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
            {footerNavs.map((nav) => (
              <div key={nav.title}>
                <h3 className="text-md font-semibold text-foreground mb-4">{nav.title}</h3>
                <ul className="space-y-3">
                  {nav.items.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <Link
                          href={item.href}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span className="text-sm text-muted-foreground">{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-background py-6 border-t border-border/20">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Diego Günther. All Rights Reserved.</p>
          <p className="text-xs mt-1">Narrative elements assisted by generative AI, guided by creative direction.</p>
        </div>
      </div>
    </footer>
  )
}
