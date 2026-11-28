export async function identifyPlantClientSide(base64Image: string, organ: string) {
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

  try {
    const response = await fetch("/api/identify-plant", {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Plant identification error:", errorText)
      throw new Error(`API error: ${response.status} - ${errorText}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error calling plant identification API:", error)
    throw error
  }
}
