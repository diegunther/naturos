"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const data = [
  { day: "Mon", monstera: 65, fiddle: 45, snake: 30, basil: 70 },
  { day: "Tue", monstera: 68, fiddle: 42, snake: 30, basil: 65 },
  { day: "Wed", monstera: 70, fiddle: 38, snake: 30, basil: 60 },
  { day: "Thu", monstera: 72, fiddle: 35, snake: 30, basil: 55 },
  { day: "Fri", monstera: 68, fiddle: 32, snake: 30, basil: 50 },
  { day: "Sat", monstera: 65, fiddle: 30, snake: 30, basil: 45 },
  { day: "Sun", monstera: 63, fiddle: 28, snake: 30, basil: 40 },
]

export default function MoistureChart() {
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
        <YAxis label={{ value: "Moisture %", angle: -90, position: "insideLeft" }} />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="monstera" stroke="#059669" activeDot={{ r: 8 }} name="Monstera" />
        <Line type="monotone" dataKey="fiddle" stroke="#0284c7" name="Fiddle Leaf Fig" />
        <Line type="monotone" dataKey="snake" stroke="#7c3aed" name="Snake Plant" />
        <Line type="monotone" dataKey="basil" stroke="#65a30d" name="Basil" />
      </LineChart>
    </ResponsiveContainer>
  )
}
