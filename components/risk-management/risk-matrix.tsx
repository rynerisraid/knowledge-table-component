"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// 风险矩阵：严重程度 x 发生概率
const riskItems = [
  {
    risk: "用药错误",
    severity: "高",
    probability: "中",
    level: "高风险",
    color: "bg-red-100 text-red-800 border-red-200",
  },
  {
    risk: "患者跌倒",
    severity: "中",
    probability: "高",
    level: "中风险",
    color: "bg-orange-100 text-orange-800 border-orange-200",
  },
  {
    risk: "管道脱落",
    severity: "中",
    probability: "中",
    level: "中风险",
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
  {
    risk: "院内感染",
    severity: "高",
    probability: "低",
    level: "中风险",
    color: "bg-orange-100 text-orange-800 border-orange-200",
  },
  {
    risk: "压疮发生",
    severity: "中",
    probability: "低",
    level: "低风险",
    color: "bg-green-100 text-green-800 border-green-200",
  },
  {
    risk: "沟通误解",
    severity: "低",
    probability: "中",
    level: "低风险",
    color: "bg-green-100 text-green-800 border-green-200",
  },
]

export function RiskMatrix() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">风险评估矩阵</h3>
        <p className="text-sm text-muted-foreground">基于严重程度和发生概率的风险分级</p>
      </div>

      <div className="space-y-3">
        {riskItems.map((item, idx) => (
          <div key={idx} className="rounded-lg border bg-muted/30 p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{item.risk}</h4>
                  <Badge variant="outline" className={item.color}>
                    {item.level}
                  </Badge>
                </div>
                <div className="mt-2 flex gap-4 text-sm text-muted-foreground">
                  <span>
                    严重程度: <span className="font-medium text-foreground">{item.severity}</span>
                  </span>
                  <span>
                    发生概率: <span className="font-medium text-foreground">{item.probability}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg bg-muted p-4">
        <p className="text-xs font-medium text-muted-foreground">风险等级说明</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200">
            高风险：需立即干预
          </Badge>
          <Badge variant="outline" className="bg-orange-100 text-orange-800 border-orange-200">
            中风险：需加强监控
          </Badge>
          <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
            低风险：常规管理
          </Badge>
        </div>
      </div>
    </Card>
  )
}
