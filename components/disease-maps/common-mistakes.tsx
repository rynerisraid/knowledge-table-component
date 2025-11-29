"use client"

import { Card } from "@/components/ui/card"
import { mockDiseaseCareMap } from "@/lib/mock-data"
import { IconAlertCircle } from "@tabler/icons-react"

export function CommonMistakes() {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-full bg-red-100 p-2 text-red-600">
          <IconAlertCircle className="size-4" />
        </div>
        <h3 className="font-semibold">常见错误</h3>
      </div>
      <div className="space-y-3">
        {mockDiseaseCareMap.commonMistakes.map((mistake, idx) => (
          <div key={idx} className="rounded-lg border border-red-200 bg-red-50 p-3">
            <p className="text-sm text-red-800">
              <span className="font-medium">{idx + 1}.</span> {mistake}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-muted p-3">
        <p className="text-xs text-muted-foreground">基于本科室近两年不良事件分析总结</p>
      </div>
    </Card>
  )
}
