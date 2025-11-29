"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockWardHeatmap } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { IconAlertTriangle, IconMapPin } from "@tabler/icons-react"

export function WardHeatmap() {
  const getRiskColor = (score: number) => {
    if (score >= 80) return "bg-red-500"
    if (score >= 60) return "bg-orange-400"
    if (score >= 40) return "bg-yellow-400"
    return "bg-green-400"
  }

  const getRiskLabel = (score: number) => {
    if (score >= 80) return "高风险"
    if (score >= 60) return "中高风险"
    if (score >= 40) return "中风险"
    return "低风险"
  }

  // 按病区分组
  const zoneA = mockWardHeatmap.filter((bed) => bed.zone === "A区")
  const zoneB = mockWardHeatmap.filter((bed) => bed.zone === "B区")

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <IconMapPin className="size-5" />
          病房风险热力图
        </CardTitle>
        <CardDescription>基于患者风险等级、距离护士站远近及近期事件的综合风险评估</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* A区 */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-muted-foreground">A区 (靠近护士站)</h4>
            <div className="grid gap-3 sm:grid-cols-3">
              {zoneA.map((bed) => (
                <div
                  key={bed.bedNumber}
                  className="relative overflow-hidden rounded-lg border bg-card p-4 transition-all hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-lg font-bold">{bed.bedNumber}</p>
                      <p className="mt-1 text-xs text-muted-foreground">距护士站 {bed.distanceFromNurseStation}m</p>
                    </div>
                    <Badge variant={bed.highRiskPatientCount > 0 ? "destructive" : "secondary"} className="text-xs">
                      {getRiskLabel(bed.riskScore)}
                    </Badge>
                  </div>

                  {/* 风险条 */}
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className={`h-full ${getRiskColor(bed.riskScore)}`} style={{ width: `${bed.riskScore}%` }} />
                  </div>

                  {bed.highRiskPatientCount > 0 && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-orange-600">
                      <IconAlertTriangle className="size-3" />
                      <span>高风险患者</span>
                    </div>
                  )}

                  {bed.recentEventCount > 0 && (
                    <p className="mt-1 text-xs text-red-600">近期有 {bed.recentEventCount} 次不良事件</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* B区 */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-muted-foreground">B区 (远离护士站)</h4>
            <div className="grid gap-3 sm:grid-cols-3">
              {zoneB.map((bed) => (
                <div
                  key={bed.bedNumber}
                  className="relative overflow-hidden rounded-lg border bg-card p-4 transition-all hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-lg font-bold">{bed.bedNumber}</p>
                      <p className="mt-1 text-xs text-muted-foreground">距护士站 {bed.distanceFromNurseStation}m</p>
                    </div>
                    <Badge variant={bed.highRiskPatientCount > 0 ? "destructive" : "secondary"} className="text-xs">
                      {getRiskLabel(bed.riskScore)}
                    </Badge>
                  </div>

                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className={`h-full ${getRiskColor(bed.riskScore)}`} style={{ width: `${bed.riskScore}%` }} />
                  </div>

                  {bed.highRiskPatientCount > 0 && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-orange-600">
                      <IconAlertTriangle className="size-3" />
                      <span>高风险患者</span>
                    </div>
                  )}

                  {bed.recentEventCount > 0 && (
                    <p className="mt-1 text-xs text-red-600">近期有 {bed.recentEventCount} 次不良事件</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 图例 */}
          <div className="flex flex-wrap items-center gap-4 rounded-lg border bg-muted/30 p-4">
            <p className="text-sm font-medium">风险等级:</p>
            <div className="flex items-center gap-2">
              <div className="size-4 rounded bg-red-500" />
              <span className="text-xs">高风险 (≥80)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-4 rounded bg-orange-400" />
              <span className="text-xs">中高 (60-79)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-4 rounded bg-yellow-400" />
              <span className="text-xs">中风险 (40-59)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-4 rounded bg-green-400" />
              <span className="text-xs">低风险 (&lt;40)</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
