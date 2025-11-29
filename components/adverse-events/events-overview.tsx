"use client"

import { Card } from "@/components/ui/card"
import { mockAdverseEvents } from "@/lib/mock-data"
import { IconFileAlert, IconAlertCircle, IconCircleCheck, IconTrendingDown } from "@tabler/icons-react"

const totalEvents = mockAdverseEvents.length
const resolvedEvents = mockAdverseEvents.filter((e) => e.resolved).length
const pendingEvents = totalEvents - resolvedEvents
const criticalEvents = mockAdverseEvents.filter((e) => e.severity === "fatal" || e.severity === "serious").length

const stats = [
  {
    title: "总事件数",
    value: totalEvents.toString(),
    description: "近两年记录",
    icon: IconFileAlert,
    color: "bg-blue-100 text-blue-600",
    trend: "较去年 -15%",
  },
  {
    title: "严重事件",
    value: criticalEvents.toString(),
    description: "需重点关注",
    icon: IconAlertCircle,
    color: "bg-red-100 text-red-600",
    trend: "已全部处理",
  },
  {
    title: "已解决",
    value: resolvedEvents.toString(),
    description: "完成改进措施",
    icon: IconCircleCheck,
    color: "bg-green-100 text-green-600",
    trend: `${((resolvedEvents / totalEvents) * 100).toFixed(0)}% 完成率`,
  },
  {
    title: "待处理",
    value: pendingEvents.toString(),
    description: "需跟进改进",
    icon: IconTrendingDown,
    color: pendingEvents > 0 ? "bg-orange-100 text-orange-600" : "bg-green-100 text-green-600",
    trend: "需立即行动",
  },
]

export function EventsOverview() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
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
