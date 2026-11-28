"use server"

import { revalidatePath } from "next/cache"

interface IdentifyPlantOptions {
  base64Image: string
  organ?: "leaf" | "flower" | "fruit" | "bark" | "auto"
  includeRelatedImages?: boolean
  noReject?: boolean
  nbResults?: number
  lang?: string
}

export async function identifyPlant({
  base64Image,
  organ = "auto",
  includeRelatedImages = true,
  noReject = false,
  nbResults = 10,
  lang = "en",
}: IdentifyPlantOptions) {
  try {
    const apiKey = process.env.PLANTNET_API_KEY
    if (!apiKey) {
      throw new Error("PLANTNET_API_KEY is not set in environment variables")
    }

    const apiUrl = `https://my-api.plantnet.org/v2/identify/all?api-key=${apiKey}&include-related-images=${includeRelatedImages}&no-reject=${noReject}&lang=${lang}`

    // Convert base64 to Blob
    const byteCharacters = atob(base64Image)
    const byteNumbers = new Array(byteCharacters.length)
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i)
    }
    const byteArray = new Uint8Array(byteNumbers)
    const blob = new Blob([byteArray], { type: "image/jpeg" })

    // Create FormData and append the image
    const formData = new FormData()
    formData.append("images", blob, "image.jpg")
    formData.append("organs", organ)

    const response = await fetch(apiUrl, {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("PlantNet API error:", errorText)
      throw new Error(`API error: ${response.status}`)
    }

    const data = await response.json()

    // Revalidate the path to ensure fresh data
    revalidatePath("/plant-diagnosis")

    return data
  } catch (error) {
    console.error("Error identifying plant:", error)
    throw error
  }
}
