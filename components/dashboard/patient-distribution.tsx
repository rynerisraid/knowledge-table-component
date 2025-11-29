"use client"

import { Card } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { generateMonthlyPatientData } from "@/lib/mock-data"

const chartConfig = {
  冠心病: { label: "冠心病", color: "hsl(var(--chart-1))" },
  高血压: { label: "高血压", color: "hsl(var(--chart-2))" },
  心力衰竭: { label: "心力衰竭", color: "hsl(var(--chart-3))" },
  糖尿病: { label: "糖尿病", color: "hsl(var(--chart-4))" },
}

export function PatientDistribution() {
  const data = generateMonthlyPatientData()

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">全年患者分布</h3>
        <p className="text-sm text-muted-foreground">按病种统计的月度收治情况</p>
      </div>
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="month" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
            <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend />
            <Bar dataKey="冠心病" fill="var(--color-冠心病)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="高血压" fill="var(--color-高血压)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="心力衰竭" fill="var(--color-心力衰竭)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="糖尿病" fill="var(--color-糖尿病)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </Card>
  )
}
