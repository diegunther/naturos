"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Leaf, Droplets, Sun, Thermometer } from "lucide-react"

const plants = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    scientificName: "Monstera deliciosa",
    category: "Tropical",
    difficulty: "Easy",
    light: "Bright, indirect",
    water: "Weekly",
    temperature: "65-80°F",
    description: "A popular houseplant known for its large, split leaves.",
    image: "/placeholder.svg?height=200&width=300&text=Monstera",
  },
  {
    id: 2,
    name: "Snake Plant",
    scientificName: "Sansevieria trifasciata",
    category: "Succulent",
    difficulty: "Easy",
    light: "Low to bright, indirect",
    water: "Every 2-4 weeks",
    temperature: "70-90°F",
    description: "A resilient plant known for its air-purifying qualities.",
    image: "/placeholder.svg?height=200&width=300&text=Snake Plant",
  },
  {
    id: 3,
    name: "Peace Lily",
    scientificName: "Spathiphyllum wallisii",
    category: "Flowering",
    difficulty: "Medium",
    light: "Low to medium, indirect",
    water: "Weekly",
    temperature: "65-80°F",
    description: "An elegant plant with white flowers, known for its air-purifying abilities.",
    image: "/placeholder.svg?height=200&width=300&text=Peace Lily",
  },
  {
    id: 4,
    name: "ZZ Plant",
    scientificName: "Zamioculcas zamiifolia",
    category: "Tropical",
    difficulty: "Easy",
    light: "Low to bright, indirect",
    water: "Every 2-4 weeks",
    temperature: "65-80°F",
    description: "A low-maintenance plant that tolerates neglect.",
    image: "/placeholder.svg?height=200&width=300&text=ZZ Plant",
  },
  {
    id: 5,
    name: "Spider Plant",
    scientificName: "Chlorophytum comosum",
    category: "Tropical",
    difficulty: "Easy",
    light: "Bright, indirect",
    water: "Weekly",
    temperature: "60-75°F",
    description: "A classic houseplant that produces baby spider plants (spiderettes).",
    image: "/placeholder.svg?height=200&width=300&text=Spider Plant",
  },
  {
    id: 6,
    name: "Aloe Vera",
    scientificName: "Aloe barbadensis miller",
    category: "Succulent",
    difficulty: "Easy",
    light: "Bright, direct",
    water: "Every 2-3 weeks",
    temperature: "60-80°F",
    description: "A medicinal plant with soothing gel inside its leaves.",
    image: "/placeholder.svg?height=200&width=300&text=Aloe Vera",
  },
  {
    id: 7,
    name: "Basil",
    scientificName: "Ocimum basilicum",
    category: "Herb",
    difficulty: "Medium",
    light: "Bright, direct",
    water: "Weekly",
    temperature: "60-80°F",
    description: "A fragrant herb commonly used in cooking.",
    image: "/placeholder.svg?height=200&width=300&text=Basil",
  },
  {
    id: 8,
    name: "Rosemary",
    scientificName: "Salvia rosmarinus",
    category: "Herb",
    difficulty: "Medium",
    light: "Bright, direct",
    water: "Every 1-2 weeks",
    temperature: "60-70°F",
    description: "An aromatic herb with needle-like leaves.",
    image: "/placeholder.svg?height=200&width=300&text=Rosemary",
  },
  {
    id: 9,
    name: "Orchid",
    scientificName: "Orchidaceae",
    category: "Flowering",
    difficulty: "Medium",
    light: "Bright, indirect",
    water: "Every 1-2 weeks",
    temperature: "65-75°F",
    description: "Exotic and beautiful flowering plants.",
    image: "/placeholder.svg?height=200&width=300&text=Orchid",
  },
  {
    id: 10,
    name: "Cactus",
    scientificName: "Cactaceae",
    category: "Succulent",
    difficulty: "Easy",
    light: "Bright, direct",
    water: "Monthly",
    temperature: "70-85°F",
    description: "A desert plant adapted to arid conditions.",
    image: "/placeholder.svg?height=200&width=300&text=Cactus",
  },
]

export default function PlantsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Filter plants based on search and category
  const filteredPlants = plants.filter((plant) => {
    const matchesSearch =
      plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || plant.category.toLowerCase() === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Search and filter controls */}
      <div className="mb-8">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search plants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {["all", "tropical", "succulent", "flowering", "herb"].map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Badge>
          ))}
        </div>
      </div>

      {/* Plants grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlants.map((plant) => (
          <Card key={plant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-muted">
              <img src={plant.image || "/placeholder.svg"} alt={plant.name} className="w-full h-full object-cover" />
            </div>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Leaf className="h-5 w-5 text-green-600" />
                {plant.name}
              </CardTitle>
              <CardDescription>{plant.scientificName}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{plant.description}</p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Sun className="h-4 w-4 text-yellow-500" />
                  <span>Light: {plant.light}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <span>Water: {plant.water}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Thermometer className="h-4 w-4 text-red-500" />
                  <span>Temp: {plant.temperature}</span>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Badge variant="secondary">{plant.category}</Badge>
                <Badge
                  variant={
                    plant.difficulty === "Easy"
                      ? "default"
                      : plant.difficulty === "Medium"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {plant.difficulty}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPlants.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No plants found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}
