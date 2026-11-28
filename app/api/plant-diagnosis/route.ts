import { NextResponse } from "next/server"
import axios from "axios"

const API_KEY = process.env.PLANTNET_API_KEY
const API_URL = "https://my-api.plantnet.org/v2/identify/all"
const CORS_PROXY = "https://cors-anywhere.herokuapp.com/"

export async function POST(request: Request) {
  const formData = await request.formData()

  try {
    const response = await axios.post(CORS_PROXY + API_URL, formData, {
      params: {
        "api-key": API_KEY,
      },
      headers: {
        "Content-Type": "multipart/form-data",
        Origin: "https://your-vercel-domain.vercel.app", // Replace with your actual Vercel domain
      },
    })

    return NextResponse.json(response.data)
  } catch (error) {
    console.error("Error during diagnosis:", error)
    if (axios.isAxiosError(error) && error.response) {
      console.error("Response data:", error.response.data)
      console.error("Response status:", error.response.status)
      console.error("Response headers:", error.response.headers)
      return NextResponse.json(
        { error: `Server error: ${error.response.status}. ${error.response.data.message || ""}` },
        { status: error.response.status },
      )
    }
    return NextResponse.json({ error: "An error occurred during plant diagnosis" }, { status: 500 })
  }
}
