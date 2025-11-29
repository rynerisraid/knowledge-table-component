"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockKnowledgeGaps } from "@/lib/mock-data"
import { IconBrain } from "@tabler/icons-react"

const priorityColors = {
  urgent: "bg-red-100 text-red-800 border-red-200",
  high: "bg-orange-100 text-orange-800 border-orange-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  low: "bg-green-100 text-green-800 border-green-200",
}

const priorityLabels = {
  urgent: "紧急",
  high: "高",
  medium: "中",
  low: "低",
}

export function KnowledgeGapAnalysis() {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center gap-2">
        <div className="rounded-full bg-purple-100 p-2 text-purple-600">
          <IconBrain className="size-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">知识缺口分析</h3>
          <p className="text-sm text-muted-foreground">护理团队能力盲区与培训建议</p>
        </div>
      </div>

      <div className="space-y-4">
        {mockKnowledgeGaps.map((gap, idx) => (
          <div key={idx} className="rounded-lg border bg-muted/30 p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{gap.nurseLevel} 级护士</h4>
                  <Badge variant="outline" className={priorityColors[gap.priorityLevel]}>
                    优先级: {priorityLabels[gap.priorityLevel]}
                  </Badge>
                </div>

                <div className="mt-3 space-y-2">
                  <div>
                    <p className="text-sm font-medium">常见知识盲区:</p>
                    <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                      {gap.commonGaps.map((g, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 size-1.5 shrink-0 rounded-full bg-orange-500" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-medium">影响照护领域:</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {gap.affectedCareAreas.map((area, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-md bg-blue-50 p-3">
                    <p className="text-sm font-medium text-blue-900">推荐培训:</p>
                    <ul className="mt-1 space-y-0.5 text-sm text-blue-800">
                      {gap.recommendedTraining.map((training, i) => (
                        <li key={i}>• {training}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
