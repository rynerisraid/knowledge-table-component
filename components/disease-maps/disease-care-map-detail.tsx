"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockDiseaseCareMap } from "@/lib/mock-data"
import { IconEye, IconPill, IconActivity, IconMessageCircle, IconAlertTriangle } from "@tabler/icons-react"

const categoryIcons = {
  observation: IconEye,
  medication: IconPill,
  procedure: IconActivity,
  communication: IconMessageCircle,
}

const categoryLabels = {
  observation: "病情观察",
  medication: "用药管理",
  procedure: "操作护理",
  communication: "沟通交流",
}

const priorityColors = {
  high: "bg-red-100 text-red-800 border-red-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  low: "bg-green-100 text-green-800 border-green-200",
}

const priorityLabels = {
  high: "高优先级",
  medium: "中优先级",
  low: "低优先级",
}

export function DiseaseCareMapDetail() {
  const careMap = mockDiseaseCareMap

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold">{careMap.careName}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{careMap.description}</p>
        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium">监测频率:</span>
          <span>{careMap.monitoringFrequency}</span>
        </div>
      </div>

      <Tabs defaultValue="care-points" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="care-points">照护要点</TabsTrigger>
          <TabsTrigger value="risk-points">风险识别</TabsTrigger>
        </TabsList>

        <TabsContent value="care-points" className="space-y-4">
          {careMap.carePoints.map((point) => {
            const Icon = categoryIcons[point.category]
            return (
              <div key={point.id} className="rounded-lg border bg-muted/30 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-primary/10 p-2 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{point.description}</h4>
                      <Badge variant="outline" className={priorityColors[point.priority]}>
                        {priorityLabels[point.priority]}
                      </Badge>
                    </div>
                    <Badge variant="outline" className="mt-2 text-xs">
                      {categoryLabels[point.category]}
                    </Badge>

                    <div className="mt-3">
                      <p className="text-sm font-medium">检查要点:</p>
                      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                        {point.checkpoints.map((checkpoint, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>{checkpoint}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {point.commonMissedSteps.length > 0 && (
                      <div className="mt-3 rounded-md bg-orange-50 p-3">
                        <p className="text-sm font-medium text-orange-800">⚠️ 常被遗漏的步骤:</p>
                        <ul className="mt-1 space-y-1 text-sm text-orange-700">
                          {point.commonMissedSteps.map((step, idx) => (
                            <li key={idx}>• {step}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </TabsContent>

        <TabsContent value="risk-points" className="space-y-4">
          {careMap.riskPoints.map((risk) => (
            <div key={risk.id} className="rounded-lg border border-orange-200 bg-orange-50/50 p-4">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-orange-100 p-2 text-orange-600">
                  <IconAlertTriangle className="size-5" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-orange-900">{risk.riskType}</h4>
                  <p className="mt-1 text-sm text-orange-800">{risk.description}</p>

                  <div className="mt-3 space-y-3">
                    <div>
                      <p className="text-sm font-medium text-orange-900">早期预警信号:</p>
                      <ul className="mt-1 space-y-1 text-sm text-orange-700">
                        {risk.earlyWarningSignals.map((signal, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-orange-600" />
                            <span>{signal}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-orange-900">预防方法:</p>
                      <ul className="mt-1 space-y-1 text-sm text-orange-700">
                        {risk.preventionMethods.map((method, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-orange-600" />
                            <span>{method}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-md bg-red-100 p-3">
                      <p className="text-sm font-medium text-red-900">应急处理:</p>
                      <p className="mt-1 text-sm text-red-800">{risk.emergencyProtocol}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </Card>
  )
}
