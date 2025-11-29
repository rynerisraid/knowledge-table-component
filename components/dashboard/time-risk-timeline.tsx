"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockTimeSlotRisks } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { IconClock, IconAlertTriangle } from "@tabler/icons-react"

export function TimeRiskTimeline() {
  const getRiskBadge = (level: string) => {
    switch (level) {
      case "high":
        return <Badge variant="destructive">高风险</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">中风险</Badge>
      case "low":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">低风险</Badge>
      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <IconClock className="size-5" />
          24小时风险时间轴
        </CardTitle>
        <CardDescription>识别不良事件高发时段,提前进行风险干预</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockTimeSlotRisks.map((slot, index) => (
            <div key={index} className="relative rounded-lg border bg-card p-4">
              {/* 时间段标题 */}
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                    <IconClock className="size-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{slot.timeSlot}</p>
                    <p className="text-xs text-muted-foreground">{slot.eventCount} 次不良事件记录</p>
                  </div>
                </div>
                {getRiskBadge(slot.riskLevel)}
              </div>

              {/* 常见事件类型 */}
              <div className="mb-3">
                <p className="mb-2 text-xs font-medium text-muted-foreground">常见事件:</p>
                <div className="flex flex-wrap gap-2">
                  {slot.commonEvents.map((event) => (
                    <Badge key={event} variant="outline" className="text-xs">
                      {event === "fall" && "跌倒"}
                      {event === "medication_error" && "用药错误"}
                      {event === "tube_displacement" && "管道脱落"}
                      {event === "communication_error" && "沟通错误"}
                      {event === "pressure_ulcer" && "压疮"}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* 风险因素 */}
              <div className="mb-3 rounded-lg bg-orange-50 p-3">
                <div className="mb-1 flex items-center gap-1 text-xs font-medium text-orange-700">
                  <IconAlertTriangle className="size-3" />
                  <span>风险因素:</span>
                </div>
                <ul className="ml-4 list-disc space-y-1">
                  {slot.riskFactors.map((factor, idx) => (
                    <li key={idx} className="text-xs text-orange-700">
                      {factor}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 干预建议 */}
              <div className="rounded-lg bg-blue-50 p-3">
                <p className="mb-1 text-xs font-medium text-blue-700">干预建议:</p>
                <ul className="ml-4 list-disc space-y-1">
                  {slot.recommendations.map((rec, idx) => (
                    <li key={idx} className="text-xs text-blue-700">
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
