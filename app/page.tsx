"use client"

import React from "react"

import { cn } from "@/lib/utils"
import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Leaf,
  Zap,
  Brain,
  Users,
  CheckCircle,
  MessageSquareHeart,
  Sparkles,
  Droplets,
  Sun,
  Thermometer,
  Activity,
  MessageCircle,
} from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Section Component for consistent padding and optional background
const Section = ({
  children,
  className,
  id,
  hasBackground = false,
}: {
  children: React.ReactNode
  className?: string
  id?: string
  hasBackground?: boolean
}) => {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24",
        hasBackground && "bg-card", // Use existing card color for section backgrounds
        className,
      )}
    >
      <div className="container">{children}</div>
    </section>
  )
}

// Feature Card Component
const FeatureCard = ({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType
  title: string
  description: string
}) => {
  return (
    <Card className="bg-background shadow-soft-sm hover:shadow-soft-md transition-shadow h-full">
      <CardHeader className="flex flex-row items-center gap-4 pb-4">
        <div className="bg-primary/10 p-3 rounded-full">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-lg font-semibold text-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}

// Draggable Environmental Reading Label Component
const DraggableReadingLabel = ({
  icon: Icon,
  text,
  initialPosition,
  delay = 0,
  animationType,
}: {
  icon: React.ElementType
  text: string
  initialPosition: { x: number; y: number }
  delay?: number
  animationType?: "haptics" | "temperature" | "solar" | "feedback" | "moisture"
}) => {
  const [position, setPosition] = useState(initialPosition)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  let labelAnimationClass = ""
  let iconAnimationClass = ""
  let initialIconColorClass = "text-primary" // Default icon color

  if (animationType === "haptics") {
    labelAnimationClass = "animate-[haptic-container-shake_1s_cubic-bezier(0.36,0.07,0.19,0.97)_infinite]"
    iconAnimationClass = "animate-[haptic-icon-throb_1s_ease-in-out_infinite]"
    initialIconColorClass = "text-primary"
  } else if (animationType === "temperature") {
    labelAnimationClass = "animate-[temperature-container-glow_6s_ease-in-out_infinite] border"
    iconAnimationClass = "animate-[temperature-icon-flow_6s_ease-in-out_infinite]"
    initialIconColorClass = ""
  } else if (animationType === "solar") {
    labelAnimationClass = "animate-[solar-container-radiate_3s_ease-in-out_infinite]"
    iconAnimationClass = "animate-[solar-icon-radiate_3s_ease-in-out_infinite]"
    initialIconColorClass = ""
  } else if (animationType === "feedback") {
    labelAnimationClass = "animate-[feedback-boing_3s_ease-out_infinite]"
    iconAnimationClass = "animate-[feedback-icon-ping_1.5s_ease-in-out_infinite_0.5s]"
  } else if (animationType === "moisture") {
    labelAnimationClass = "animate-[moisture-bob_2.5s_ease-in-out_infinite]"
    iconAnimationClass = "animate-[moisture-icon-ripple_4s_ease-in-out_infinite]"
    initialIconColorClass = ""
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    })
    e.preventDefault()
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return

    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Add global mouse event listeners when dragging
  React.useEffect(() => {
    if (isDragging) {
      const handleGlobalMouseMove = (e: MouseEvent) => {
        setPosition({
          x: e.clientX - dragStart.x,
          y: e.clientY - dragStart.y,
        })
      }

      const handleGlobalMouseUp = () => {
        setIsDragging(false)
      }

      document.addEventListener("mousemove", handleGlobalMouseMove)
      document.addEventListener("mouseup", handleGlobalMouseUp)

      return () => {
        document.removeEventListener("mousemove", handleGlobalMouseMove)
        document.removeEventListener("mouseup", handleGlobalMouseUp)
      }
    }
  }, [isDragging, dragStart])

  return (
    <div
      className={cn(
        "absolute z-20 flex items-center space-x-2 bg-card/80 backdrop-blur-sm text-foreground px-3 py-1.5 rounded-lg shadow-soft-md text-xs md:text-sm animate-fadeIn cursor-move select-none",
        labelAnimationClass,
        isDragging && "cursor-grabbing shadow-lg scale-105",
        !isDragging && "hover:shadow-lg transition-shadow",
      )}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        animationDelay: `${delay}ms`,
        userSelect: "none",
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <Icon className={cn("h-4 w-4", initialIconColorClass, iconAnimationClass)} />
      <span>{text}</span>
    </div>
  )
}

export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 lg:py-40 bg-gradient-to-br from-primary/5 via-background to-secondary/5 overflow-hidden">
        <div className="absolute inset-0 opacity-30 animate-bg-pan bg-gradient-to-tr from-primary/10 via-secondary/10 to-primary/10 bg-[length:200%_200%]"></div>
        <div className="container relative z-10 grid lg:grid-cols-2 items-center gap-12">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium font-handwritten border border-primary/20">
              <Leaf className="h-4 w-4" />
              <span>An IoT System for Plant Lovers</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Fostering Deeper Connections Between People and Plants
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
              NaturOS uses smart care and embodied interaction to create meaningful, intuitive relationships that go
              beyond simple data.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <Button
                size="lg"
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-soft-sm hover:shadow-soft-md transform hover:scale-[1.02] transition-all duration-200 w-full sm:w-auto"
              >
                <Link href="#journey">
                  Explore The Story
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-primary/30 text-primary hover:bg-primary/10 hover:text-primary w-full sm:w-auto"
              >
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-[350px] md:h-[450px] lg:h-[550px] flex items-center justify-center">
            <Image
              src="/images/naturos-device.png" // This is the central device image
              alt="NaturOS IoT device with a plant"
              width={350}
              height={525}
              className="object-contain animate-float z-10"
              priority
            />
            {/* Draggable Environmental Reading Labels */}
            <DraggableReadingLabel
              icon={MessageCircle}
              text="Feedback"
              initialPosition={{ x: 50, y: 50 }}
              delay={200}
              animationType="feedback"
            />
            <DraggableReadingLabel
              icon={Sun}
              text="Solar"
              initialPosition={{ x: 300, y: 120 }}
              delay={400}
              animationType="solar"
            />
            <DraggableReadingLabel
              icon={Thermometer}
              text="Temperature"
              initialPosition={{ x: 50, y: 250 }}
              delay={600}
              animationType="temperature"
            />
            <DraggableReadingLabel
              icon={Activity}
              text="Haptics"
              initialPosition={{ x: 300, y: 320 }}
              delay={800}
              animationType="haptics"
            />
            <DraggableReadingLabel
              icon={Droplets}
              text="Moisture"
              initialPosition={{ x: 175, y: 400 }}
              delay={1000}
              animationType="moisture"
            />

            {/* Optional: decorative background elements */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-2xl"></div>
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-secondary/5 rounded-full blur-2xl"></div>
          </div>
        </div>
      </section>

      {/* About Us / Core Concept Section (Adapting "The Journey") */}
      <Section id="journey">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-soft-lg p-8 md:p-12 lg:p-16">
            <Image
              src="/images/energy-awareness-device.jpeg"
              alt="Hand-drawn illustration of a hand holding an energy monitoring device with a small landscape visible on its screen, symbolizing the shift from energy awareness to embodied connection."
              fill
              className="object-contain rounded-2xl overflow-hidden"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              From Energy Awareness to{" "}
              <span className="text-primary font-handwritten text-4xl md:text-5xl">Embodied Connection</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              NaturOS began with a simple question: how can technology make us feel more connected to the world around
              us? An experiment with solar energy revealed that data alone can make interactions transactional, not
              relational. This insight pivoted the project towards plants—living entities that invite a more intuitive,
              caring engagement.
            </p>
            <div className="bg-primary/5 p-6 rounded-lg border border-primary/10 space-y-3">
              <h4 className="font-semibold text-foreground flex items-center">
                <Sparkles className="h-5 w-5 text-primary mr-2" />
                Core Design Question:
              </h4>
              <p className="text-sm text-muted-foreground italic">
                "How can IoT and AI mediate a deeper, emotionally resonant connection between people and plants, moving
                beyond mere automation?"
              </p>
            </div>
            <Button asChild variant="link" className="text-primary hover:text-primary/80 px-0">
              <Link href="/mission">
                Discover Our Values <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* Features Section */}
      <Section id="features" hasBackground>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">How NaturOS Nurtures</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-3">
            Explore the key features designed to enhance your bond with your green companions.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={Zap}
            title="Smart Sensing & Care"
            description="Monitors soil moisture, light, and temperature, providing timely, intuitive care prompts instead of just raw data."
          />
          <FeatureCard
            icon={Brain}
            title="AI-Powered Insights"
            description="Leverages AI for plant identification and health diagnosis, offering understandable insights and actionable advice."
          />
          <FeatureCard
            icon={MessageSquareHeart}
            title="Embodied Interaction"
            description="Moves beyond screens to explore haptic feedback and ambient cues, allowing you to 'feel' your plant's needs."
          />
          <FeatureCard
            icon={Leaf}
            title="Personalized Plant Profiles"
            description="Create detailed profiles for each plant, tracking their growth, care history, and unique characteristics."
          />
          <FeatureCard
            icon={Users}
            title="Community & Learning"
            description="Connect with other plant lovers, share experiences, and learn through interactive modules and AI guidance."
          />
          <FeatureCard
            icon={CheckCircle}
            title="Sustainable by Design"
            description="Built with a focus on longevity and mindful resource use, encouraging a sustainable approach to plant care."
          />
        </div>
      </Section>

      {/* Call to Action Section (Adapting "Build Wius") */}
      <Section id="contact" className="bg-primary text-primary-foreground">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join the NaturOS Vision</h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            NaturOS is more than a product; it's a movement towards more empathetic and sustainable technology. If
            you're passionate about innovative interaction design, plant science, or fostering our collective
            relationship with nature, let's connect.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="bg-card text-primary hover:bg-card/90 shadow-soft-sm hover:shadow-soft-md transform hover:scale-[1.02] transition-all duration-200 w-full sm:w-auto"
            >
              <Link href="/contact">Collaborate With Me</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-transparent border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary w-full sm:w-auto"
            >
              <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                View on GitHub
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
