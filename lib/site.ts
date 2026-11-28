/** "/naturos" on GitHub Pages (set by the deploy workflow), empty when running locally. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

/** Prefix a file in /public with the base path. next/image and plain <a>/<img> need this; next/link does it on its own. */
export const asset = (path: string) => `${basePath}${path}`

export const site = {
  name: "NaturOS",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://diegunther.github.io/naturos",
  tagline: "An IoT system for embodied, ritual plant care",
  description:
    "NaturOS is a plant-care device and web platform that make looking after plants feel physical again: soil, light and temperature sensing, spoken through haptics, sound and light instead of raw data.",
  author: { name: "Diego Günther", url: "https://www.diegunther.com" },
  caseStudy: "https://www.diegunther.com/work/naturos",
  email: "hello@diegunther.com",
  links: {
    github: "https://github.com/diegunther",
    linkedin: "https://www.linkedin.com/in/diegunther",
  },
  nav: [
    { href: "/#how-it-works", label: "How it works" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/identify-plant", label: "Identify a plant" },
    { href: "/plants", label: "Plant library" },
  ],
}
