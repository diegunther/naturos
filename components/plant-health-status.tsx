"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, Check, Info } from "lucide-react"

export default function PlantHealthStatus() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-medium text-lg">Monstera Deliciosa</h3>
                <p className="text-sm text-muted-foreground">Last scan: Today, 10:23 AM</p>
              </div>
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Healthy</Badge>
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden mb-4">
              <Image src="/placeholder.svg?height=300&width=300" alt="Monstera plant" fill className="object-cover" />
            </div>
            <div className="flex items-center gap-2 text-sm text-green-600">
              <Check className="h-4 w-4" />
              <span>No issues detected</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-medium text-lg">Fiddle Leaf Fig</h3>
                <p className="text-sm text-muted-foreground">Last scan: Yesterday, 4:15 PM</p>
              </div>
              <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Issue Detected</Badge>
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden mb-4">
              <Image
                src="/placeholder.svg?height=300&width=300"
                alt="Fiddle Leaf Fig with brown spots"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex items-start gap-2 text-sm text-amber-600">
              <AlertTriangle className="h-4 w-4 mt-0.5" />
              <div>
                <span className="font-medium">Possible Leaf Spot Disease</span>
                <p className="text-muted-foreground mt-1">Brown spots detected on 3 leaves</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6">
          <h3 className="font-medium text-lg mb-4">Disease Analysis: Fiddle Leaf Fig</h3>

          <Tabs defaultValue="diagnosis">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="diagnosis">Diagnosis</TabsTrigger>
              <TabsTrigger value="treatment">Treatment</TabsTrigger>
              <TabsTrigger value="prevention">Prevention</TabsTrigger>
            </TabsList>

            <TabsContent value="diagnosis" className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Leaf Spot Disease (90% confidence)</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Leaf spot is a common fungal disease that affects many houseplants, including Fiddle Leaf Figs. It
                    appears as brown or black spots on the leaves, often with yellow halos around them.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="relative aspect-square rounded-lg overflow-hidden">
                  <Image
                    src="/placeholder.svg?height=200&width=200"
                    alt="Close-up of leaf spot"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square rounded-lg overflow-hidden">
                  <Image
                    src="/placeholder.svg?height=200&width=200"
                    alt="Affected leaf"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="treatment" className="space-y-4 pt-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                    1
                  </div>
                  <p className="text-sm">
                    Remove all affected leaves with clean, sterilized scissors or pruning shears.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                    2
                  </div>
                  <p className="text-sm">
                    Apply a fungicide specifically formulated for leaf spot disease. Follow the product instructions
                    carefully.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                    3
                  </div>
                  <p className="text-sm">
                    Isolate the plant from other houseplants to prevent the disease from spreading.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                    4
                  </div>
                  <p className="text-sm">Adjust care routine according to the prevention tips.</p>
                </div>
              </div>

              <Button className="mt-4">View Recommended Products</Button>
            </TabsContent>

            <TabsContent value="prevention" className="space-y-4 pt-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-600 mt-0.5" />
                  <p className="text-sm">Avoid overhead watering. Water at the base of the plant to keep leaves dry.</p>
                </div>

                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-600 mt-0.5" />
                  <p className="text-sm">Improve air circulation around the plant.</p>
                </div>

                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-600 mt-0.5" />
                  <p className="text-sm">
                    Avoid overcrowding plants, which can create humid conditions that promote fungal growth.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-600 mt-0.5" />
                  <p className="text-sm">
                    Clean your gardening tools regularly, especially after working with infected plants.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-600 mt-0.5" />
                  <p className="text-sm">Apply a preventative fungicide during humid periods.</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
