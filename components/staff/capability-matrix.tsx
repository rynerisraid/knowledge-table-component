"use client"

import { Card } from "@/components/ui/card"
import { mockWardStatistics } from "@/lib/mock-data"
import { IconChartPie } from "@tabler/icons-react"

const levelData = [
  { level: "N4", label: "专家", count: mockWardStatistics.nursesByLevel.N4, color: "bg-orange-500" },
  { level: "N3", label: "高级", count: mockWardStatistics.nursesByLevel.N3, color: "bg-purple-500" },
  { level: "N2", label: "中级", count: mockWardStatistics.nursesByLevel.N2, color: "bg-green-500" },
  { level: "N1", label: "初级", count: mockWardStatistics.nursesByLevel.N1, color: "bg-blue-500" },
  { level: "N0", label: "新入职", count: mockWardStatistics.nursesByLevel.N0, color: "bg-gray-500" },
]

const totalNurses = Object.values(mockWardStatistics.nursesByLevel).reduce((a, b) => a + b, 0)

export function CapabilityMatrix() {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-full bg-blue-100 p-2 text-blue-600">
          <IconChartPie className="size-4" />
        </div>
        <h3 className="font-semibold">能力结构</h3>
      </div>

      <div className="space-y-3">
        {levelData.map((item) => {
          const percentage = (item.count / totalNurses) * 100
          return (
            <div key={item.level}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium">
                  {item.level} - {item.label}
                </span>
                <span className="text-muted-foreground">
                  {item.count}人 ({percentage.toFixed(0)}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted">
                <div className={`h-full rounded-full ${item.color}`} style={{ width: `${percentage}%` }} />
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 rounded-lg bg-muted p-3">
        <p className="text-xs text-muted-foreground">建议: 高级及以上护士占比偏低，需加强人才培养</p>
      </div>
    </Card>
  )
}
