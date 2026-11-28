import Image from "next/image"
import { Droplets, Thermometer, Sun, Cloud } from "lucide-react"

export function FeaturesSection() {
  return (
    <section className="py-20 bg-[#f5f7f5] dark:bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-[#1b4332] dark:text-muted-foreground uppercase tracking-wider mb-4">LEAFLY'S FEATURES</p>
          <h2 className="text-5xl font-bold text-[#1b4332] dark:text-primary-foreground text-center">
            Green tools for
            <br />
            green thumbs
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Feature 1 */}
          <div className="bg-white dark:bg-card rounded-3xl p-8 shadow-lg">
            <div className="relative h-[300px] w-full mb-8 rounded-2xl overflow-hidden">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Person checking plant moisture levels on phone"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <div className="bg-red-100 text-red-800 px-4 py-2 rounded-full flex items-center backdrop-blur-sm">
                  <Thermometer className="h-4 w-4 mr-2" />
                  <span className="text-sm">High temperatures today</span>
                </div>
                <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full flex items-center backdrop-blur-sm">
                  <Cloud className="h-4 w-4 mr-2" />
                  <span className="text-sm">Rain reported</span>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-[#1b4332] dark:text-primary-foreground mb-4">
              Intelligent watering reminders
            </h3>
            <p className="text-gray-600 dark:text-muted-foreground">
              Leafly's smart algorithms utilize over 30 parameters, along with local climate and weather data, to notify
              you when it's the perfect time to water your plant.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-[#1b4332] dark:bg-primary rounded-3xl p-8 text-white">
            <div className="relative h-[300px] w-full mb-8 rounded-2xl overflow-hidden">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Person watering plants"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 bg-white rounded-full h-16 w-16 flex items-center justify-center">
                <Droplets className="h-8 w-8 text-[#1b4332]" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">... and reminders for fertilizing and more</h3>
            <p className="text-white/80">
              Leafly's smart algorithms will also notify you when it's time to fertilize, mist, repot, and clean your
              plants for optimal growth.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
          {/* Additional Features */}
          <div className="bg-white dark:bg-card rounded-2xl p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="h-20 w-20 rounded-full bg-[#1b4332]/10 flex items-center justify-center">
                <Thermometer className="h-10 w-10 text-[#1b4332] dark:text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-[#1b4332] dark:text-primary-foreground mb-4">
              Temperature Monitoring
            </h3>
            <p className="text-gray-600 dark:text-muted-foreground">
              Track ambient temperature to ensure your plants are in their optimal growing conditions.
            </p>
          </div>

          <div className="bg-white dark:bg-card rounded-2xl p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="h-20 w-20 rounded-full bg-[#1b4332]/10 flex items-center justify-center">
                <Sun className="h-10 w-10 text-[#1b4332] dark:text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-[#1b4332] dark:text-primary-foreground mb-4">
              Light Intensity Tracking
            </h3>
            <p className="text-gray-600 dark:text-muted-foreground">
              Monitor sunlight exposure to find the perfect spot for each of your plants.
            </p>
          </div>

          <div className="bg-white dark:bg-card rounded-2xl p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="h-20 w-20 rounded-full bg-[#1b4332]/10 flex items-center justify-center">
                <Droplets className="h-10 w-10 text-[#1b4332] dark:text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-[#1b4332] dark:text-primary-foreground mb-4">Moisture Monitoring</h3>
            <p className="text-gray-600 dark:text-muted-foreground">
              Keep track of soil moisture levels and receive timely watering reminders.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
