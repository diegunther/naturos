"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const data = [
  { day: "Mon", temperature: 22, optimal: 21 },
  { day: "Tue", temperature: 23, optimal: 21 },
  { day: "Wed", temperature: 24, optimal: 21 },
  { day: "Thu", temperature: 23, optimal: 21 },
  { day: "Fri", temperature: 22, optimal: 21 },
  { day: "Sat", temperature: 21, optimal: 21 },
  { day: "Sun", temperature: 20, optimal: 21 },
]

export default function TemperatureChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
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
        <YAxis label={{ value: "Temperature (°C)", angle: -90, position: "insideLeft" }} />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="temperature" stroke="#ef4444" activeDot={{ r: 8 }} name="Actual Temperature" />
        <Line type="monotone" dataKey="optimal" stroke="#6b7280" strokeDasharray="3 3" name="Optimal Temperature" />
      </LineChart>
    </ResponsiveContainer>
  )
}
