"use client"

import { Card } from "@/components/ui/card"
import { mockAdverseEvents } from "@/lib/mock-data"
import { IconAlertTriangle, IconShieldCheck, IconClipboardList, IconTrendingDown } from "@tabler/icons-react"

const riskStats = [
  {
    title: "活跃风险点",
    value: "8",
    description: "需持续监控",
    icon: IconAlertTriangle,
    color: "bg-orange-100 text-orange-600",
    trend: "+2 较上月",
  },
  {
    title: "已控制风险",
    value: "15",
    description: "已实施预防措施",
    icon: IconShieldCheck,
    color: "bg-green-100 text-green-600",
    trend: "+3 较上月",
  },
  {
    title: "待处理事件",
    value: mockAdverseEvents.filter((e) => !e.resolved).length.toString(),
    description: "需跟进改进",
    icon: IconClipboardList,
    color: "bg-red-100 text-red-600",
    trend: "需立即处理",
  },
  {
    title: "风险趋势",
    value: "-12%",
    description: "本月较上月",
    icon: IconTrendingDown,
    color: "bg-blue-100 text-blue-600",
    trend: "持续改善中",
  },
]

export function RiskDashboard() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {riskStats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title} className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <div className="mt-2 flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold tracking-tight">{stat.value}</h3>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{stat.description}</p>
                <p className="mt-2 text-xs font-medium text-muted-foreground">{stat.trend}</p>
              </div>
              <div className={`rounded-lg p-3 ${stat.color}`}>
                <Icon className="size-5" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
