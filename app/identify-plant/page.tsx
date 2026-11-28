"use client"

import type React from "react"
import { useState, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Upload, Loader2, AlertCircle } from "lucide-react"
import { identifyPlantClientSide } from "@/app/utils/plantnet-api"
import { NoResultsFallback } from "@/components/no-results-fallback"
import { DiagnosisLoading } from "@/components/diagnosis-loading"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function PlantDiagnosisPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [diagnosisResult, setDiagnosisResult] = useState<any>(null)
  const [organ, setOrgan] = useState<"leaf" | "flower" | "fruit" | "bark" | "auto">("auto")
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (!["image/jpeg", "image/png"].includes(file.type)) {
        setError("Please upload a JPEG or PNG image.")
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result as string
        setSelectedImage(base64String.split(",")[1])
        setPreviewImage(base64String)
        setError(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  const handleDiagnosis = async () => {
    if (!selectedImage) return

    setIsLoading(true)
    setDiagnosisResult(null)
    setError(null)

    try {
      const result = await identifyPlantClientSide(selectedImage, organ)

      if (result.results && result.results.length > 0) {
        setDiagnosisResult(result)
      } else {
        setDiagnosisResult({ noResults: true })
      }
    } catch (error) {
      console.error("Error during diagnosis:", error)
      setError(error instanceof Error ? error.message : "An unknown error occurred during plant identification")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Identify Plant</h1>
      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <Card>
        <CardHeader>
          <CardTitle>Upload a photo of your plant</CardTitle>
          <CardDescription>
            Our AI will analyze the image and provide information about your plant's health.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-4">
            <Button onClick={triggerFileInput}>
              <Upload className="mr-2 h-4 w-4" />
              Select Image
            </Button>
            <Input
              ref={fileInputRef}
              id="picture"
              type="file"
              accept="image/jpeg,image/png"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
          {previewImage && (
            <div className="mt-4">
              <Image
                src={previewImage || "/placeholder.svg"}
                alt="Selected plant"
                width={300}
                height={300}
                className="rounded-lg mx-auto"
              />
            </div>
          )}
          <div className="mt-4 space-y-4">
            <div className="flex items-center space-x-2">
              <Label htmlFor="organ">Plant Organ:</Label>
              <Select value={organ} onValueChange={(value: any) => setOrgan(value)}>
                <SelectTrigger id="organ">
                  <SelectValue placeholder="Select organ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto</SelectItem>
                  <SelectItem value="leaf">Leaf</SelectItem>
                  <SelectItem value="flower">Flower</SelectItem>
                  <SelectItem value="fruit">Fruit</SelectItem>
                  <SelectItem value="bark">Bark</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleDiagnosis} disabled={!selectedImage || isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Identifying...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Identify Plant
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {isLoading ? (
        <DiagnosisLoading />
      ) : (
        diagnosisResult && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Diagnosis Result</CardTitle>
            </CardHeader>
            <CardContent>
              {diagnosisResult.noResults ? (
                <NoResultsFallback
                  onTryAgain={() => {
                    setSelectedImage(null)
                    setPreviewImage(null)
                    setDiagnosisResult(null)
                    if (fileInputRef.current) fileInputRef.current.value = ""
                  }}
                />
              ) : (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold">Species:</h3>
                    <p>
                      {diagnosisResult.results[0].species.scientificNameWithoutAuthor ||
                        diagnosisResult.results[0].species.scientificName}
                    </p>
                    {diagnosisResult.results[0].species.commonNames &&
                      diagnosisResult.results[0].species.commonNames.length > 0 && (
                        <p className="text-sm text-muted-foreground">
                          Common name: {diagnosisResult.results[0].species.commonNames[0]}
                        </p>
                      )}
                  </div>
                  <div>
                    <h3 className="font-semibold">Confidence Score:</h3>
                    <p>{(diagnosisResult.results[0].score * 100).toFixed(2)}%</p>
                  </div>
                  {diagnosisResult.results[0].images && diagnosisResult.results[0].images.length > 0 && (
                    <div>
                      <h3 className="font-semibold">Reference Image:</h3>
                      <div className="relative h-48 w-48 mt-2">
                        <Image
                          src={diagnosisResult.results[0].images[0].url.m || "/placeholder.svg"}
                          alt="Reference plant"
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Image by: {diagnosisResult.results[0].images[0].author || "Unknown"}
                      </p>
                    </div>
                  )}
                  {diagnosisResult.results[0].gbif && (
                    <div>
                      <h3 className="font-semibold">Additional Information:</h3>
                      <a
                        href={`https://www.gbif.org/species/${diagnosisResult.results[0].gbif.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        View on Global Biodiversity Information Facility
                      </a>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )
      )}
    </div>
  )
}
