import Image from "next/image"
import Link from "next/link"
import {
  Activity,
  ArrowRight,
  BookOpen,
  Camera,
  Download,
  Droplets,
  Eye,
  HandHeart,
  Leaf,
  NotebookPen,
  Recycle,
  ShieldCheck,
  Sun,
  Thermometer,
  Volume2,
  Waves,
} from "lucide-react"
import { asset, site } from "@/lib/site"
import { Button } from "@/components/ui/button"
import { DeviceModel } from "@/components/device-model"

const signals = [
  { icon: Droplets, label: "Soil moisture", className: "left-0 top-[14%]" },
  { icon: Sun, label: "Light & solar", className: "right-0 top-[22%]" },
  { icon: Thermometer, label: "Temperature", className: "left-[2%] top-[52%]" },
  { icon: Activity, label: "Haptic pulse", className: "right-[2%] top-[60%]" },
  { icon: Volume2, label: "Sound cues", className: "left-[22%] bottom-[4%]" },
]

const challenges = [
  {
    title: "Engagement fatigue",
    text: "People abandon smart devices that feel purely functional. Another app with another notification is easy to ignore.",
  },
  {
    title: "Over-datafication",
    text: "A moisture reading of 31% means little to most people. Raw sensor data without context pushes non-technical users away.",
  },
  {
    title: "Disconnection",
    text: "Dashboards pull plant care onto a screen, away from the soil, the leaves and the light where it actually happens.",
  },
]

const steps = [
  {
    n: "01",
    icon: Waves,
    title: "Sense",
    text: "Probes in the soil read moisture, an infrared sensor reads temperature and a small solar cell reads the light the plant is getting.",
  },
  {
    n: "02",
    icon: Leaf,
    title: "Interpret",
    text: "Readings are compared with what that species needs, so NaturOS knows the difference between a thirsty fern and a cactus that is fine.",
  },
  {
    n: "03",
    icon: HandHeart,
    title: "Speak",
    text: "Instead of a number, the device answers with a gentle vibration, a short sound or a change in its little landscape screen. You feel it before you read it.",
  },
]

const features = [
  {
    icon: Droplets,
    title: "Water levels you can feel",
    text: "Touch the device and it pulses softly when the soil is dry. No pop-up needed.",
  },
  {
    icon: Volume2,
    title: "Feedback through sound and haptics",
    text: "Each need has its own short, calm cue, so care works without looking at a screen. Visual, sonic and haptic channels make it usable for more people.",
  },
  {
    icon: Sun,
    title: "Listen to the solar energy",
    text: "The solar cell turns sunlight into sound. Bright windowsills hum; dim corners go quiet.",
  },
  {
    icon: NotebookPen,
    title: "Auto-journaling",
    text: "Watering, light and temperature are logged over time, so you can see how a plant responds to your care.",
    href: "/dashboard",
    cta: "See the dashboard",
  },
  {
    icon: Camera,
    title: "Identify from a photo",
    text: "Not sure what you brought home? Photograph a leaf or flower and get likely species with a confidence score.",
    href: "/identify-plant",
    cta: "How it works",
  },
  {
    icon: BookOpen,
    title: "Plant library",
    text: "Care basics for common houseplants and herbs: light, water, temperature and whether they are safe around pets.",
    href: "/plants",
    cta: "Browse plants",
  },
]

const parts: [string, string][] = [
  ["Microcontroller", "Arduino Nano for the prototype; ESP32 for the connected version"],
  ["Soil moisture", "Seeed Studio Grove capacitive moisture sensor"],
  ["Temperature", "Crowtail infrared temperature sensor"],
  ["Light & power", "Mini 5 V / 60 mA solar panel, also used as a light sensor"],
  ["Display", "0.96″ 128×64 SSD1306 OLED showing a small landscape"],
  ["Feedback", "Vibration motor and a piezo sound module"],
  ["Enclosure", "3D-printed shell, modelled in Tinkercad (see the model below)"],
]

const process = [
  {
    title: "Research",
    text: "A literature review on biophilic interaction design, plus interviews with plant owners about why they keep, forget and lose plants.",
  },
  {
    title: "Prototyping",
    text: "Breadboard first, then a soldered build with sensors, OLED, haptics and sound, housed in a 3D-printed shell.",
  },
  {
    title: "Software",
    text: "A React and Next.js dashboard, with plant identification through the Pl@ntNet API and early image classifiers trained in Teachable Machine.",
  },
  {
    title: "Testing",
    text: "Iterative sessions with users tuned the strength of the vibration, the choice of sounds and how much the dashboard should say.",
  },
]

const tools = [
  "Arduino IDE",
  "ESP32",
  "Tinkercad",
  "Spline",
  "Teachable Machine",
  "Hugging Face",
  "Pl@ntNet API",
  "Next.js",
  "React",
  "Vercel",
  "GitHub",
  "Cursor",
]

const ethics = [
  {
    icon: Eye,
    title: "An aid, not a replacement",
    text: "NaturOS nudges you to look at your plant, not away from it. It is designed so people keep, and grow, their own observational skills.",
  },
  {
    icon: ShieldCheck,
    title: "Care with data",
    text: "Plant photos are sent only to identify them and are not stored by this site. Sensor data and images are never repurposed without consent.",
  },
  {
    icon: HandHeart,
    title: "More than one way in",
    text: "Every message is available as touch, sound and visuals, so the system works for people with low vision, hearing loss or screen fatigue.",
  },
  {
    icon: Recycle,
    title: "Sustainable by design",
    text: "A small solar cell, low-power parts and a repairable printed case. Built to last, and to make energy use something you can hear.",
  },
]

function SectionHeading({ eyebrow, title, intro, id }: { eyebrow: string; title: string; intro?: string; id: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-medium md:text-5xl">
        {title}
      </h2>
      {intro && <p className="prose-body mt-5">{intro}</p>}
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_40%,hsl(var(--ochre)/0.18),transparent_70%),radial-gradient(50%_60%_at_10%_90%,hsl(var(--primary)/0.10),transparent_70%)]"
        />
        <div className="container relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow mb-6">
              <Leaf className="h-4 w-4 text-primary" aria-hidden="true" />
              {site.tagline}
            </p>
            <h1 id="hero-title" className="text-5xl font-medium leading-[1.05] md:text-6xl lg:text-7xl">
              Plant care you can <em className="font-normal italic text-primary">feel</em>, not just read.
            </h1>
            <p className="prose-body mt-6 max-w-xl">
              NaturOS is a small device that lives in your plant&apos;s pot and a web platform that goes with it. It
              senses soil, light and temperature, and tells you what your plant needs through touch, sound and light
              instead of another wall of numbers.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="#how-it-works">
                  See how it works <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/dashboard">Open the dashboard demo</Link>
              </Button>
            </div>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <Image
              src={asset("/images/naturos-device.webp")}
              alt="Illustration of the NaturOS device: a soft, cream-coloured box with a small landscape screen and two probes pushed into the soil."
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 80vw"
              className="object-contain motion-safe:animate-float"
            />
            <ul aria-label="What the device senses and how it responds" className="absolute inset-0">
              {signals.map(({ icon: Icon, label, className }) => (
                <li
                  key={label}
                  className={`absolute flex items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 text-xs font-medium shadow-soft backdrop-blur md:text-sm ${className}`}
                >
                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Story */}
      <section aria-labelledby="story" className="section border-t border-border">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-last aspect-[4/5] overflow-hidden rounded-2xl bg-card shadow-soft lg:order-first">
            <Image
              src={asset("/images/energy-awareness-device.webp")}
              alt="Hand-drawn illustration of a hand holding an energy monitor with a small landscape on its screen."
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow mb-3">The story</p>
            <h2 id="story" className="text-3xl font-medium md:text-5xl">
              From energy awareness to embodied connection
            </h2>
            <div className="prose-body mt-6 space-y-4">
              <p>
                NaturOS started with a broader question: can technology make us feel more connected to the world
                around us? A first experiment turned solar energy into something you could see and hear.
              </p>
              <p>
                It taught an important lesson. When the experience was only data, people treated it as a
                transaction. They checked it, then forgot it. So the project turned to plants: living things that
                already invite care, patience and touch.
              </p>
            </div>
            <figure className="mt-8 border-l-4 border-ochre pl-6">
              <blockquote className="font-display text-xl leading-snug md:text-2xl">
                “How might we design IoT systems that help people build deeper, emotionally resonant relationships
                with their plants, moving beyond automation into embodied, ritual care?”
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted-foreground">The design question</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section aria-labelledby="challenges" className="section bg-card">
        <div className="container">
          <SectionHeading
            id="challenges"
            eyebrow="The problem"
            title="Smart plant tools mostly make care feel like admin"
            intro="Most IoT plant sensors turn the relationship into monitoring. Research and interviews pointed to three reasons people stop using them."
          />
          <ol className="grid gap-6 md:grid-cols-3">
            {challenges.map((c, i) => (
              <li key={c.title} className="rounded-xl border border-border bg-background p-6">
                <span className="font-display text-4xl text-ochre" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-medium">{c.title}</h3>
                <p className="mt-2 text-muted-foreground">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-it-works" className="section">
        <div className="container">
          <SectionHeading
            id="how-it-works"
            eyebrow="How it works"
            title="Sense, interpret, speak"
            intro="NaturOS treats a plant's needs as signals to be felt, not figures to be checked. One loop runs quietly in the pot."
          />
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map(({ n, icon: Icon, title, text }) => (
              <li key={title} className="relative rounded-xl border border-border bg-card p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-sm text-muted-foreground" aria-hidden="true">
                    {n}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-medium">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>

          <figure className="mt-16 overflow-hidden rounded-2xl border border-border bg-card">
            <Image
              src={asset("/images/case/device.png")}
              alt="NaturOS concept board. Left: 'Reconnect with nature. Live mindfully.' Right: two watercolour drawings of the device standing in water, the second one vibrating, with ripples spreading around its probes."
              width={1024}
              height={528}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="p-4 text-sm text-muted-foreground">
              Concept board: the device at rest, and the device asking for attention through vibration.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features" className="section bg-card">
        <div className="container">
          <SectionHeading
            id="features"
            eyebrow="Features"
            title="What NaturOS does"
            intro="The device handles the moment-to-moment care. The web platform keeps the longer story."
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text, href, cta }) => (
              <li key={title} className="flex flex-col rounded-xl border border-border bg-background p-6">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-sans text-lg font-semibold">{title}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{text}</p>
                {href && (
                  <Link
                    href={href}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">: {title}</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Hardware */}
      <section aria-labelledby="hardware" className="section">
        <div className="container grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
          <figure className="overflow-hidden rounded-2xl border border-border bg-card">
            <Image
              src={asset("/images/case/hardware.png")}
              alt="Labelled wiring of the prototype: an Arduino Nano on a breadboard, connected to an infrared temperature sensor, a capacitive soil moisture sensor, a small OLED display and a mini solar panel."
              width={1024}
              height={547}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="p-4 text-sm text-muted-foreground">The first working prototype, wired on a breadboard.</figcaption>
          </figure>
          <div>
            <p className="eyebrow mb-3">Hardware</p>
            <h2 id="hardware" className="text-3xl font-medium md:text-4xl">
              What&apos;s inside
            </h2>
            <p className="prose-body mt-4">Off-the-shelf, low-power parts, chosen so the device can be rebuilt and repaired.</p>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {parts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3 text-sm">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-muted-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="container mt-20 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="lg:order-last">
            <DeviceModel />
          </div>
          <div>
            <p className="eyebrow mb-3">The enclosure</p>
            <h3 className="text-3xl font-medium md:text-4xl">Turn it around</h3>
            <p className="prose-body mt-4">
              The shell was modelled in Tinkercad and 3D printed. It holds the electronics in a soft, upright body
              with a window for the screen, five slots that let sound out, and two flat probes that reach into the
              soil. It&apos;s small enough to sit in a
              pot without taking over.
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-4 text-sm">
              {[
                ["Width", "46 mm"],
                ["Depth", "34 mm"],
                ["Height", "134 mm"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-border bg-card p-3">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="mt-1 font-display text-xl tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-muted-foreground">Height includes the probes.</p>
            <Button asChild variant="outline" className="mt-6">
              <a href={asset("/models/naturos-device.stl")} download="naturos-enclosure.stl">
                <Download aria-hidden="true" /> Download the STL (1.1 MB)
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process" className="section bg-card">
        <div className="container">
          <SectionHeading
            id="process"
            eyebrow="Process"
            title="Three weeks of research through design"
            intro="Explore, listen, reconceptualise, prototype, print, test, repeat. Each round put a physical thing in front of people as early as possible."
          />
          <ol className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="border-t-2 border-primary pt-5">
                <span className="text-sm font-semibold text-muted-foreground">Phase {i + 1}</span>
                <h3 className="mt-1 text-xl font-medium">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ol>

          <figure className="mt-16 overflow-hidden rounded-2xl border border-border bg-background">
            <Image
              src={asset("/images/case/behind-the-scenes.png")}
              alt="Ten photos from the making of NaturOS, labelled Explore, Develop and listen, Reconceptualise, Select, Integration, Prototype, Simulate, 3D print, Develop and Evaluate."
              width={1024}
              height={542}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="p-4 text-sm text-muted-foreground">
              Behind the scenes, from the first breadboard to the printed enclosure in soil. Sound module by Ralf
              Schreiber.
            </figcaption>
          </figure>

          <div className="mt-12">
            <h3 className="font-sans text-sm font-semibold">Tools used</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {tools.map((t) => (
                <li key={t} className="rounded-full border border-border bg-background px-3 py-1 text-sm text-muted-foreground">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Ethics */}
      <section aria-labelledby="ethics" className="section">
        <div className="container">
          <SectionHeading
            id="ethics"
            eyebrow="Values"
            title="Ethics and accessibility"
            intro="Technology that sits in someone's home, and next to something they care for, has to earn its place."
          />
          <ul className="grid gap-6 sm:grid-cols-2">
            {ethics.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-5 rounded-xl border border-border bg-card p-6">
                <Icon className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="prose-body mt-10 max-w-3xl">
            Next, NaturOS could grow beyond the windowsill: shared devices for community gardens, and plant stories
            passed between neighbours.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section aria-labelledby="contact" className="bg-primary text-primary-foreground">
        <div className="container py-20 text-center md:py-24">
          <h2 id="contact" className="mx-auto max-w-2xl text-3xl font-medium md:text-5xl">
            Interested in calmer, more caring technology?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg opacity-90">
            If you work on interaction design, plant science or tech for nature connection, I&apos;d love to hear from
            you.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary">
              <a href={`mailto:${site.email}?subject=NaturOS`}>Email {site.author.name.split(" ")[0]}</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/60 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <a href={site.caseStudy}>Read the full case study</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
