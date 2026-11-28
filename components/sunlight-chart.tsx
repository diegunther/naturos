"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const data = [
  { day: "Mon", intensity: 75 },
  { day: "Tue", intensity: 80 },
  { day: "Wed", intensity: 65 },
  { day: "Thu", intensity: 70 },
  { day: "Fri", intensity: 60 },
  { day: "Sat", intensity: 85 },
  { day: "Sun", intensity: 90 },
]

export default function SunlightChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis label={{ value: "Light Intensity %", angle: -90, position: "insideLeft" }} />
        <Tooltip />
        <Legend />
        <Bar dataKey="intensity" fill="#f59e0b" name="Sunlight Intensity" />
      </BarChart>
    </ResponsiveContainer>
  )
}
