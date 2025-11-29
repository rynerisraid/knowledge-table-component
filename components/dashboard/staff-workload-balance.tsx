"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockNurseStaff, mockPatients } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { IconUsers, IconAlertTriangle } from "@tabler/icons-react"

export function StaffWorkloadBalance() {
  // 计算每个护士的工作负荷
  const nurseWorkloads = mockNurseStaff.map((nurse) => {
    const assignedPatients = mockPatients.filter((p) => p.assignedNurseId === nurse.id)
    const totalRiskScore = assignedPatients.reduce((sum, patient) => {
      return sum + patient.nrsAssessment.score
    }, 0)

    // 工作负荷 = 患者数量 × 20 + 总风险评分 × 5
    const workload = assignedPatients.length * 20 + totalRiskScore * 5
    const workloadPercent = Math.min(Math.round((workload / 200) * 100), 100)

    return {
      nurse,
      patientCount: assignedPatients.length,
      totalRiskScore,
      workload,
      workloadPercent,
      patients: assignedPatients,
    }
  })

  const getWorkloadStatus = (percent: number) => {
    if (percent >= 80) return { label: "过载", color: "destructive" as const }
    if (percent >= 60) return { label: "饱和", color: "warning" as const }
    if (percent >= 40) return { label: "适中", color: "default" as const }
    return { label: "轻松", color: "success" as const }
  }

  const getProgressColor = (percent: number) => {
    if (percent >= 80) return "[&>div]:bg-red-500"
    if (percent >= 60) return "[&>div]:bg-yellow-500"
    return "[&>div]:bg-blue-500"
  }

  // 识别需要人力调配的情况
  const overloadedNurses = nurseWorkloads.filter((n) => n.workloadPercent >= 80)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <IconUsers className="size-5" />
          护理人力负荷均衡分析
        </CardTitle>
        <CardDescription>基于患者数量和风险等级的护士工作负荷评估</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* 护士工作负荷列表 */}
          {nurseWorkloads.map((item) => {
            const status = getWorkloadStatus(item.workloadPercent)
            return (
              <div key={item.nurse.id} className="rounded-lg border bg-card p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {item.nurse.level}
                    </div>
                    <div>
                      <p className="font-semibold">{item.nurse.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.nurse.yearsOfExperience}年经验 · {item.nurse.shiftSchedule === "day" && "白班"}
                        {item.nurse.shiftSchedule === "night" && "夜班"}
                        {item.nurse.shiftSchedule === "evening" && "中班"}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      status.color === "destructive"
                        ? "destructive"
                        : status.color === "warning"
                          ? "outline"
                          : "secondary"
                    }
                    className={status.color === "warning" ? "border-yellow-500 bg-yellow-50 text-yellow-700" : ""}
                  >
                    {status.label}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">工作负荷</span>
                    <span className="font-semibold">
                      {item.patientCount} 患者 · 风险总分 {item.totalRiskScore}
                    </span>
                  </div>
                  <Progress value={item.workloadPercent} className={`h-2 ${getProgressColor(item.workloadPercent)}`} />
                  <p className="text-xs text-muted-foreground">{item.workloadPercent}% 负荷</p>
                </div>

                {/* 负责的患者列表 */}
                {item.patients.length > 0 && (
                  <div className="mt-3 space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">负责患者:</p>
                    <div className="flex flex-wrap gap-2">
                      {item.patients.map((patient) => (
                        <Badge
                          key={patient.id}
                          variant={patient.nrsAssessment.level === "NRS3" ? "destructive" : "secondary"}
                          className="text-xs"
                        >
                          {patient.name} ({patient.nrsAssessment.level})
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}

          {/* 人力调配建议 */}
          {overloadedNurses.length > 0 && (
            <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-orange-700">
                <IconAlertTriangle className="size-4" />
                <span>人力调配建议</span>
              </div>
              <ul className="ml-4 list-disc space-y-1 text-sm text-orange-700">
                {overloadedNurses.map((item) => (
                  <li key={item.nurse.id}>
                    {item.nurse.name} 工作负荷过重({item.workloadPercent}%),建议协调其他护士分担高风险患者
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 计算说明 */}
          <div className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
            <p className="font-medium">工作负荷计算:</p>
            <p className="mt-1">负荷分数 = 患者数量 × 20 + NRS风险总分 × 5</p>
            <p className="mt-1">负荷百分比 = (负荷分数 / 200) × 100%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
