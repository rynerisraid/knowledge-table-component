"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { IconSchool } from "@tabler/icons-react"

const trainingRecommendations = [
  {
    priority: "urgent",
    topic: "心电图识别培训",
    targetGroup: "N1-N2护士",
    reason: "多起ST段识别延误",
    duration: "2周",
  },
  {
    priority: "high",
    topic: "急救药物使用",
    targetGroup: "N0-N1护士",
    reason: "用药错误风险较高",
    duration: "1周",
  },
  {
    priority: "medium",
    topic: "心衰照护专项",
    targetGroup: "全体护士",
    reason: "心衰患者增多",
    duration: "1个月",
  },
]

const priorityColors = {
  urgent: "bg-red-100 text-red-800 border-red-200",
  high: "bg-orange-100 text-orange-800 border-orange-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
}

const priorityLabels = {
  urgent: "紧急",
  high: "高优先级",
  medium: "中优先级",
}

export function TrainingRecommendations() {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-full bg-green-100 p-2 text-green-600">
          <IconSchool className="size-4" />
        </div>
        <h3 className="font-semibold">培训建议</h3>
      </div>

      <div className="space-y-3">
        {trainingRecommendations.map((rec, idx) => (
          <div key={idx} className="rounded-lg border bg-muted/30 p-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-medium">{rec.topic}</h4>
                  <Badge variant="outline" className={`text-xs ${priorityColors[rec.priority]}`}>
                    {priorityLabels[rec.priority]}
                  </Badge>
                </div>
                <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                  <p>对象: {rec.targetGroup}</p>
                  <p>原因: {rec.reason}</p>
                  <p>周期: {rec.duration}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
