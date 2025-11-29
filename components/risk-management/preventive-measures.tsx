"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IconShieldCheck, IconAlertTriangle, IconBook } from "@tabler/icons-react"

const preventiveMeasuresByRisk = {
  medication: {
    title: "用药安全",
    icon: IconShieldCheck,
    measures: [
      {
        category: "双人核对制度",
        items: ["高危药物必须双人核对", "核对患者姓名、床号、药名、剂量、途径", "特殊用药时间节点提醒"],
      },
      {
        category: "系统辅助",
        items: ["药物剂量计算器", "药物相互作用提醒", "过敏史自动预警"],
      },
      {
        category: "培训强化",
        items: ["常用急救药物培训每季度一次", "特殊给药途径操作演练", "用药错误案例学习"],
      },
    ],
  },
  fall: {
    title: "跌倒预防",
    icon: IconAlertTriangle,
    measures: [
      {
        category: "风险评估",
        items: ["入院24小时内完成跌倒风险评估", "每周重新评估高风险患者", "药物调整后及时评估"],
      },
      {
        category: "环境改善",
        items: ["床旁护栏固定检查", "地面防滑处理", "夜间照明充足"],
      },
      {
        category: "患者教育",
        items: ["告知跌倒风险并签字确认", "指导正确的活动方法", "强调呼叫器的使用"],
      },
    ],
  },
}

export function PreventiveMeasures() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">预防措施指引</h3>
        <p className="text-sm text-muted-foreground">针对高发风险的系统化预防方案</p>
      </div>

      <Tabs defaultValue="medication" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="medication">用药安全</TabsTrigger>
          <TabsTrigger value="fall">跌倒预防</TabsTrigger>
        </TabsList>

        {Object.entries(preventiveMeasuresByRisk).map(([key, data]) => (
          <TabsContent key={key} value={key} className="space-y-4">
            <div className="flex items-center gap-2 rounded-lg bg-primary/5 p-3">
              <data.icon className="size-5 text-primary" />
              <h4 className="font-semibold">{data.title}</h4>
            </div>

            {data.measures.map((measure, idx) => (
              <div key={idx} className="rounded-lg border bg-muted/30 p-4">
                <h5 className="mb-3 font-medium">{measure.category}</h5>
                <ul className="space-y-2">
                  {measure.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Badge
                        variant="outline"
                        className="mt-0.5 size-5 shrink-0 items-center justify-center p-0 text-xs"
                      >
                        {i + 1}
                      </Badge>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="rounded-lg bg-blue-50 p-4">
              <div className="flex items-start gap-2">
                <IconBook className="mt-0.5 size-5 shrink-0 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-900">实施要点</p>
                  <p className="mt-1 text-sm text-blue-800">
                    所有预防措施需记录在案，定期检查执行情况。每月进行一次团队复盘，分析执行中的问题并持续改进。
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  )
}
