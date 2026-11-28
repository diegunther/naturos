import { type NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const apiKey = process.env.PLANTNET_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "PLANTNET_API_KEY is not set in environment variables" }, { status: 500 })
  }

  const apiUrl = `https://my-api.plantnet.org/v2/identify/all?api-key=${apiKey}`

  try {
    const formData = await req.formData()

    const response = await fetch(apiUrl, {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("PlantNet API error:", errorText)
      return NextResponse.json({ error: `API error: ${response.status} - ${errorText}` }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error calling PlantNet API:", error)
    return NextResponse.json({ error: "An error occurred while processing your request" }, { status: 500 })
  }
}
