"use client"

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { series } from "@/lib/demo-data"

type Row = { day: string } & Record<string, number | string>

/**
 * A line chart with a real data table underneath for screen readers and anyone who prefers numbers.
 * Lines differ by dash pattern as well as colour.
 */
export function ReadingChart({ data, unit, caption }: { data: Row[]; unit: string; caption: string }) {
  return (
    <figure>
      <div className="h-[320px] w-full" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" tickLine={false} fontSize={12} />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              tickLine={false}
              fontSize={12}
              width={48}
              tickFormatter={(v) => `${v}${unit}`}
            />
            <Tooltip
              formatter={(v) => `${v}${unit}`}
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 8,
                color: "hsl(var(--popover-foreground))",
              }}
            />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            {series.map((s) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.name}
                stroke={s.color}
                strokeWidth={2.5}
                strokeDasharray={s.dash}
                dot={{ r: 3 }}
                activeDot={{ r: 6 }}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-medium text-primary underline-offset-4 hover:underline">
          Show the data as a table
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left">
            <caption className="sr-only">{caption}</caption>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-2 pr-4 font-semibold">Day</th>
                {series.map((s) => (
                  <th key={s.key} scope="col" className="py-2 pr-4 font-semibold">{s.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.day} className="border-b border-border/60">
                  <th scope="row" className="py-2 pr-4 font-medium">{row.day}</th>
                  {series.map((s) => (
                    <td key={s.key} className="py-2 pr-4 tabular-nums text-muted-foreground">
                      {row[s.key]}
                      {unit}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  )
}
