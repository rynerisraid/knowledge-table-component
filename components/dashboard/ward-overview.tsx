"use client"

import { Card } from "@/components/ui/card"
import { mockWardStatistics } from "@/lib/mock-data"
import { IconStethoscope, IconAlertTriangle, IconBed } from "@tabler/icons-react"

const stats = [
  {
    title: "在院患者",
    value: mockWardStatistics.totalPatients,
    icon: IconBed,
    description: "当前住院人数",
    trend: "+2 较昨日",
  },
  {
    title: "危重患者",
    value: mockWardStatistics.highRiskPatientCount,
    icon: IconAlertTriangle,
    description: "需重点关注",
    trend: "3 危重 / 8 重症",
    alert: true,
  },
  {
    title: "护理人员",
    value: Object.values(mockWardStatistics.nursesByLevel).reduce((a, b) => a + b, 0),
    icon: IconStethoscope,
    description: "在岗护士数",
    trend: `平均 ${mockWardStatistics.averagePatientsPerNurse} 患者/护士`,
  },
  {
    title: "不良事件",
    value: mockWardStatistics.adverseEventCount,
    icon: IconAlertTriangle,
    description: "本月记录",
    trend: "较上月 -1",
    success: true,
  },
]

export function WardOverview() {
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
                <p
                  className={`mt-2 text-xs font-medium ${
                    stat.alert ? "text-orange-600" : stat.success ? "text-green-600" : "text-muted-foreground"
                  }`}
                >
                  {stat.trend}
                </p>
              </div>
              <div
                className={`rounded-lg p-3 ${
                  stat.alert
                    ? "bg-orange-100 text-orange-600"
                    : stat.success
                      ? "bg-green-100 text-green-600"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                <Icon className="size-5" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
