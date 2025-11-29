"use client"

import { Card } from "@/components/ui/card"
import { mockNurseStaff, mockWardStatistics } from "@/lib/mock-data"
import { IconUsers, IconUserCheck, IconBriefcase, IconChartBar } from "@tabler/icons-react"

const totalNurses = mockNurseStaff.length
const onDutyNurses = mockNurseStaff.filter((n) => n.shiftSchedule === "day").length
const avgExperience = Math.round(mockNurseStaff.reduce((sum, n) => sum + n.yearsOfExperience, 0) / totalNurses)
const workload = mockWardStatistics.averagePatientsPerNurse

const stats = [
  {
    title: "护理人员总数",
    value: totalNurses.toString(),
    description: "含各能力层级",
    icon: IconUsers,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "当前在岗",
    value: onDutyNurses.toString(),
    description: "日班护士数",
    icon: IconUserCheck,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "平均经验",
    value: `${avgExperience}年`,
    description: "团队平均工龄",
    icon: IconBriefcase,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "工作负荷",
    value: workload.toString(),
    description: "患者/护士比",
    icon: IconChartBar,
    color: workload > 2 ? "bg-orange-100 text-orange-600" : "bg-green-100 text-green-600",
  },
]

export function StaffOverview() {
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
