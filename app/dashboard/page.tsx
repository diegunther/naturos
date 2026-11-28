import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Droplets, Thermometer, Sun, Camera, Plus, Leaf, Bug } from "lucide-react" // Added Bug
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import MoistureChart from "@/components/moisture-chart"
import TemperatureChart from "@/components/temperature-chart"
import SunlightChart from "@/components/sunlight-chart"
import PlantHealthStatus from "@/components/plant-health-status"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-muted-foreground">Monitor and manage your plants</p>
            </div>
            <div className="flex items-center gap-4">
              <Select defaultValue="living-room">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="living-room">Living Room</SelectItem>
                  <SelectItem value="bedroom">Bedroom</SelectItem>
                  <SelectItem value="kitchen">Kitchen</SelectItem>
                  <SelectItem value="balcony">Balcony</SelectItem>
                </SelectContent>
              </Select>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Plant
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Leafly Hubs</CardTitle>
                <Leaf className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4</div>
                <p className="text-xs text-muted-foreground">2 standard, 2 pro versions</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  Average Moisture
                  <Bug className="h-3 w-3 text-red-400 ml-1 opacity-70" /> {/* Little friend example */}
                </CardTitle>
                <Droplets className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">68%</div>
                <p className="text-xs text-muted-foreground">+2% from last week</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Temperature</CardTitle>
                <Thermometer className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">22°C</div>
                <p className="text-xs text-muted-foreground">-1°C from yesterday</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Light Intensity</CardTitle>
                <Sun className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Medium</div>
                <p className="text-xs text-muted-foreground">Optimal for most plants</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="w-full overflow-x-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="moisture">Moisture</TabsTrigger>
              <TabsTrigger value="temperature">Temperature</TabsTrigger>
              <TabsTrigger value="sunlight">Sunlight</TabsTrigger>
              <TabsTrigger value="health" className="flex items-center gap-2">
                Health
                <Badge variant="outline" className="ml-1 text-xs">
                  Pro
                </Badge>
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>Plants Overview</CardTitle>
                    <CardDescription>Status of all your connected Leafly Hubs</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b pb-4">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                            <Leaf className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium">Monstera Deliciosa</p>
                            <p className="text-sm text-muted-foreground">Living Room</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Healthy</Badge>
                      </div>

                      <div className="flex items-center justify-between border-b pb-4">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                            <Leaf className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium">Fiddle Leaf Fig</p>
                            <p className="text-sm text-muted-foreground">Bedroom</p>
                          </div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Needs Water</Badge>
                      </div>

                      <div className="flex items-center justify-between border-b pb-4">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                            <Leaf className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium">Snake Plant</p>
                            <p className="text-sm text-muted-foreground">Kitchen</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Healthy</Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                            <Leaf className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium">Basil</p>
                            <p className="text-sm text-muted-foreground">Balcony</p>
                          </div>
                        </div>
                        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Low Light</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Alerts</CardTitle>
                    <CardDescription>Issues that need your attention</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4 border-b pb-4">
                        <Droplets className="h-5 w-5 text-blue-500 mt-0.5" />
                        <div>
                          <p className="font-medium">Low Moisture</p>
                          <p className="text-sm text-muted-foreground">Fiddle Leaf Fig needs water</p>
                          <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 border-b pb-4">
                        <Sun className="h-5 w-5 text-yellow-500 mt-0.5" />
                        <div>
                          <p className="font-medium">Low Light</p>
                          <p className="text-sm text-muted-foreground">Basil needs more sunlight</p>
                          <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <Camera className="h-5 w-5 text-red-500 mt-0.5" />
                        <div>
                          <p className="font-medium">Possible Disease</p>
                          <p className="text-sm text-muted-foreground">Check Monstera for leaf spots</p>
                          <p className="text-xs text-muted-foreground mt-1">3 days ago</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="moisture">
              <Card>
                <CardHeader>
                  <CardTitle>Moisture Levels</CardTitle>
                  <CardDescription>Soil moisture readings over the past 7 days</CardDescription>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <MoistureChart />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="temperature">
              <Card>
                <CardHeader>
                  <CardTitle>Temperature Readings</CardTitle>
                  <CardDescription>Temperature data over the past 7 days</CardDescription>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <TemperatureChart />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sunlight">
              <Card>
                <CardHeader>
                  <CardTitle>Sunlight Intensity</CardTitle>
                  <CardDescription>Light levels over the past 7 days</CardDescription>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <SunlightChart />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="health">
              <Card>
                <CardHeader>
                  <CardTitle>Plant Health Analysis</CardTitle>
                  <CardDescription>Disease detection and health monitoring (Pro feature)</CardDescription>
                </CardHeader>
                <CardContent>
                  <PlantHealthStatus />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
