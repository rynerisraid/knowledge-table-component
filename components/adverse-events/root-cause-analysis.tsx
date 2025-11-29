"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { IconBulb } from "@tabler/icons-react"

const rootCauses = [
  {
    category: "知识技能不足",
    count: 5,
    percentage: 42,
    examples: ["药物剂量不熟悉", "心电图识别能力弱"],
    color: "bg-red-100 text-red-800 border-red-200",
  },
  {
    category: "流程执行不规范",
    count: 3,
    percentage: 25,
    examples: ["未执行双人核对", "风险评估遗漏"],
    color: "bg-orange-100 text-orange-800 border-orange-200",
  },
  {
    category: "沟通协调问题",
    count: 2,
    percentage: 17,
    examples: ["交班信息遗漏", "患者教育不到位"],
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
  {
    category: "环境设施缺陷",
    count: 2,
    percentage: 16,
    examples: ["护栏缺失", "照明不足"],
    color: "bg-blue-100 text-blue-800 border-blue-200",
  },
]

export function RootCauseAnalysis() {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center gap-2">
        <div className="rounded-full bg-purple-100 p-2 text-purple-600">
          <IconBulb className="size-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">根因分析</h3>
          <p className="text-sm text-muted-foreground">不良事件的根本原因分类统计</p>
        </div>
      </div>

      <div className="space-y-4">
        {rootCauses.map((cause, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={cause.color}>
                  {cause.category}
                </Badge>
                <span className="text-sm text-muted-foreground">{cause.count} 起</span>
              </div>
              <span className="text-sm font-semibold">{cause.percentage}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary" style={{ width: `${cause.percentage}%` }} />
            </div>
            <div className="ml-2 text-xs text-muted-foreground">典型案例: {cause.examples.join("、")}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg bg-blue-50 p-4">
        <p className="text-sm font-medium text-blue-900">改进重点</p>
        <p className="mt-1 text-sm text-blue-800">
          42%的事件源于知识技能不足，需加强针对性培训。建立资深护士带教制度，重点提升初级护士的实践能力。
        </p>
      </div>
    </Card>
  )
}
