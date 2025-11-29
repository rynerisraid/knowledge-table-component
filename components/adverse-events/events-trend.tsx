"use client"

import { Card } from "@/components/ui/card"
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { generateAdverseEventTrend } from "@/lib/mock-data"

const chartConfig = {
  用药错误: { label: "用药错误", color: "hsl(var(--chart-1))" },
  跌倒: { label: "跌倒", color: "hsl(var(--chart-2))" },
  压疮: { label: "压疮", color: "hsl(var(--chart-3))" },
  其他: { label: "其他", color: "hsl(var(--chart-4))" },
}

export function EventsTrend() {
  const data = generateAdverseEventTrend()

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">不良事件趋势</h3>
        <p className="text-sm text-muted-foreground">近半年各类事件发生情况</p>
      </div>
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="month" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
            <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend />
            <Line type="monotone" dataKey="用药错误" stroke="var(--color-用药错误)" strokeWidth={2} />
            <Line type="monotone" dataKey="跌倒" stroke="var(--color-跌倒)" strokeWidth={2} />
            <Line type="monotone" dataKey="压疮" stroke="var(--color-压疮)" strokeWidth={2} />
            <Line type="monotone" dataKey="其他" stroke="var(--color-其他)" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </Card>
  )
}
