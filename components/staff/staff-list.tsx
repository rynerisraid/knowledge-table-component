"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { mockNurseStaff, mockPatients } from "@/lib/mock-data"
import { IconUser, IconAward } from "@tabler/icons-react"

const nurseLevelLabels = {
  N0: "新入职",
  N1: "初级",
  N2: "中级",
  N3: "高级",
  N4: "专家",
}

const nurseLevelColors = {
  N0: "bg-gray-100 text-gray-800",
  N1: "bg-blue-100 text-blue-800",
  N2: "bg-green-100 text-green-800",
  N3: "bg-purple-100 text-purple-800",
  N4: "bg-orange-100 text-orange-800",
}

export function StaffList() {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">护理人员详情</h3>
          <p className="text-sm text-muted-foreground">能力层级、工作负荷与知识盲区分析</p>
        </div>
      </div>

      <div className="space-y-4">
        {mockNurseStaff.map((nurse) => {
          const patients = mockPatients.filter((p) => nurse.currentPatients.includes(p.id))
          const workloadPercentage = (nurse.currentPatients.length / 3) * 100 // 假设最大负荷为3人

          return (
            <div key={nurse.id} className="rounded-lg border bg-muted/30 p-5">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <IconUser className="size-6" />
                </div>

                <div className="flex-1 space-y-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{nurse.name}</h4>
                      <Badge variant="outline" className={nurseLevelColors[nurse.level]}>
                        {nurse.level} - {nurseLevelLabels[nurse.level]}
                      </Badge>
                    </div>
                    <div className="mt-1 flex gap-4 text-sm text-muted-foreground">
                      <span>工龄: {nurse.yearsOfExperience}年</span>
                      <span>
                        班次:{" "}
                        {nurse.shiftSchedule === "day" ? "日班" : nurse.shiftSchedule === "night" ? "夜班" : "晚班"}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-medium">工作负荷</span>
                      <span className="text-muted-foreground">{nurse.currentPatients.length} 位患者</span>
                    </div>
                    <Progress value={workloadPercentage} className="h-2" />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="mb-2 text-sm font-medium">擅长病种</p>
                      <div className="flex flex-wrap gap-1">
                        {nurse.specialties.map((specialty, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {specialty === "coronary_heart_disease"
                              ? "冠心病"
                              : specialty === "hypertension"
                                ? "高血压"
                                : specialty === "heart_failure"
                                  ? "心衰"
                                  : specialty === "arrhythmia"
                                    ? "心律失常"
                                    : specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-sm font-medium">负责患者</p>
                      {patients.length > 0 ? (
                        <div className="space-y-1">
                          {patients.map((patient) => (
                            <div key={patient.id} className="text-xs text-muted-foreground">
                              {patient.name} - {patient.bedNumber}
                              <Badge variant="outline" className="ml-2 text-[10px]">
                                {patient.severity === "critical"
                                  ? "危重"
                                  : patient.severity === "severe"
                                    ? "重症"
                                    : patient.severity === "moderate"
                                      ? "中度"
                                      : "轻度"}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground">暂无患者</p>
                      )}
                    </div>
                  </div>

                  {nurse.knowledgeGaps.length > 0 && (
                    <div className="rounded-md bg-orange-50 p-3">
                      <p className="text-sm font-medium text-orange-900">⚠️ 知识盲区</p>
                      <ul className="mt-1 space-y-0.5 text-xs text-orange-800">
                        {nurse.knowledgeGaps.map((gap, idx) => (
                          <li key={idx}>• {gap}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {nurse.trainingHistory.length > 0 && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <IconAward className="size-4" />
                      <span>
                        最近培训: {nurse.trainingHistory[0].topic}({nurse.trainingHistory[0].score}分)
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
