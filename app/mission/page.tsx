import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Camera, Heart, Sprout, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function MissionPage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-12">
      <section className="mb-16">
        <h2 className="text-3xl font-semibold mb-8 text-center">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Sustainability Card */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Sprout className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-medium mb-2">Sustainability</h3>
                <p className="text-muted-foreground text-sm">
                  We're committed to sustainable practices in agriculture and technology, ensuring our solutions benefit
                  both people and planet.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Care Card */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-medium mb-2">Care</h3>
                <p className="text-muted-foreground text-sm">
                  Our technology is designed with care at its core, helping you nurture your plants with precision and
                  attention.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Community Card */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-medium mb-2">Community</h3>
                <p className="text-muted-foreground text-sm">
                  We believe in the power of community, connecting plant enthusiasts and sharing knowledge globally.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Build With Us Section */}
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-semibold mb-4">Build With Us</h3>
            <p className="mb-6 max-w-2xl mx-auto">
              Join us in revolutionizing plant care with smart technology. Whether you're an individual enthusiast or
              representing an institution, we'd love to collaborate with you.
            </p>
            <Button variant="secondary" asChild>
              <Link href="/contact">Get Started</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-medium mb-6">Our Devices</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Leaf className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-2">Leafly Version 1</h3>
                  <p className="text-sm text-muted-foreground">
                    Our entry-level smart care device equipped with advanced sensors to monitor your plant's vital
                    signs.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Camera className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-2">Leafly Version 2</h3>
                  <p className="text-sm text-muted-foreground">
                    Advanced device with integrated camera for health monitoring and disease detection.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-medium mb-6">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="overflow-hidden">
            <div className="relative aspect-video">
              <Image
                src="/placeholder.svg?height=200&width=400"
                alt="Agricultural project"
                fill
                className="object-cover"
              />
            </div>
            <CardContent className="p-4">
              <h3 className="font-medium mb-1">Rural Farming Initiative</h3>
              <p className="text-sm text-muted-foreground">Supporting sustainable agriculture in developing regions.</p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <div className="relative aspect-video">
              <Image
                src="/placeholder.svg?height=200&width=400"
                alt="Educational program"
                fill
                className="object-cover"
              />
            </div>
            <CardContent className="p-4">
              <h3 className="font-medium mb-1">Educational Outreach</h3>
              <p className="text-sm text-muted-foreground">Bringing plant science to schools and universities.</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
