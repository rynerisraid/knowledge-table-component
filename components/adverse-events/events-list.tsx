"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockAdverseEvents, mockPatients, mockNurseStaff } from "@/lib/mock-data"
import { IconAlertCircle, IconCircleCheck } from "@tabler/icons-react"

const eventTypeLabels = {
  medication_error: "用药错误",
  fall: "跌倒",
  pressure_ulcer: "压疮",
  infection: "感染",
  tube_displacement: "管道脱落",
  communication_error: "沟通错误",
  other: "其他",
}

const severityColors = {
  fatal: "bg-red-100 text-red-800 border-red-200",
  serious: "bg-orange-100 text-orange-800 border-orange-200",
  moderate: "bg-yellow-100 text-yellow-800 border-yellow-200",
  minor: "bg-green-100 text-green-800 border-green-200",
}

const severityLabels = {
  fatal: "致命",
  serious: "严重",
  moderate: "中度",
  minor: "轻微",
}

export function EventsList() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">不良事件详细记录</h3>
        <p className="text-sm text-muted-foreground">包含事件描述、根本原因、经验教训与改进措施</p>
      </div>

      <div className="space-y-4">
        {mockAdverseEvents.map((event) => {
          const patient = mockPatients.find((p) => p.id === event.patientId)
          const nurse = event.relatedNurseId ? mockNurseStaff.find((n) => n.id === event.relatedNurseId) : null

          return (
            <div key={event.id} className="rounded-lg border bg-muted/30 p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{eventTypeLabels[event.eventType]}</h4>
                    <Badge variant="outline" className={severityColors[event.severity]}>
                      {severityLabels[event.severity]}
                    </Badge>
                    {event.resolved ? (
                      <Badge variant="outline" className="bg-green-100 text-green-800">
                        <IconCircleCheck className="mr-1 size-3" />
                        已解决
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-orange-100 text-orange-800">
                        <IconAlertCircle className="mr-1 size-3" />
                        处理中
                      </Badge>
                    )}
                  </div>

                  <div className="mt-3 space-y-3 text-sm">
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div>
                        <span className="font-medium">发生时间: </span>
                        <span className="text-muted-foreground">
                          {new Date(event.occurredAt).toLocaleString("zh-CN")}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium">患者: </span>
                        <span className="text-muted-foreground">
                          {patient?.name} ({patient?.bedNumber})
                        </span>
                      </div>
                      {nurse && (
                        <div>
                          <span className="font-medium">相关护士: </span>
                          <span className="text-muted-foreground">{nurse.name}</span>
                        </div>
                      )}
                    </div>

                    <div className="rounded-lg bg-background p-3">
                      <p className="font-medium">事件描述:</p>
                      <p className="mt-1 text-muted-foreground">{event.description}</p>
                    </div>

                    <div className="rounded-lg bg-red-50 p-3">
                      <p className="font-medium text-red-900">根本原因:</p>
                      <p className="mt-1 text-red-800">{event.rootCause}</p>
                    </div>

                    <div className="rounded-lg bg-blue-50 p-3">
                      <p className="font-medium text-blue-900">预防措施:</p>
                      <p className="mt-1 text-blue-800">{event.preventiveMeasures}</p>
                    </div>

                    <div className="rounded-lg bg-green-50 p-3">
                      <p className="font-medium text-green-900">经验教训:</p>
                      <p className="mt-1 text-green-800">{event.lessonsLearned}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 rounded-lg bg-muted p-4">
        <p className="text-sm font-medium">持续改进建议</p>
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          <li>• 每月组织一次不良事件案例讨论会</li>
          <li>• 建立"踩坑"经验分享机制，新护士入职时学习</li>
          <li>• 定期更新照护图谱，将新发现的风险点纳入系统</li>
          <li>• 对高频风险点制定标准化预防流程</li>
        </ul>
      </div>
    </Card>
  )
}
