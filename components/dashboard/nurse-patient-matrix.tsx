"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockNursePatientMatches } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { IconUsers, IconAlertCircle } from "@tabler/icons-react"

export function NursePatientMatrix() {
  const getMatchColor = (status: string) => {
    switch (status) {
      case "optimal":
        return "bg-green-100 text-green-700 border-green-200"
      case "acceptable":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "suboptimal":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "critical":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "balanced":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">均衡</Badge>
      case "attention_needed":
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">需关注</Badge>
      case "critical":
        return <Badge variant="destructive">危险</Badge>
      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <IconUsers className="size-5" />
          护士-患者匹配矩阵
        </CardTitle>
        <CardDescription>基于护士能级与患者病情的匹配度分析,确保人力资源合理配置</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockNursePatientMatches.map((match) => (
            <div key={match.nurseId} className="rounded-lg border bg-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {match.nurseLevel}
                  </div>
                  <div>
                    <p className="font-semibold">{match.nurseName}</p>
                    <p className="text-xs text-muted-foreground">工作负荷: {match.workloadScore}/100</p>
                  </div>
                </div>
                {getStatusBadge(match.overallMatchStatus)}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {match.patients.map((patient) => (
                  <div
                    key={patient.patientId}
                    className={`rounded-lg border p-3 ${getMatchColor(patient.matchStatus)}`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{patient.patientName}</p>
                        <p className="text-xs opacity-80">风险等级: {patient.nrsLevel}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        匹配度 {patient.matchScore}
                      </Badge>
                    </div>
                    {patient.matchStatus === "critical" && (
                      <div className="mt-2 flex items-center gap-1 text-xs">
                        <IconAlertCircle className="size-3" />
                        <span>需要资深护士支援</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 说明 */}
        <div className="mt-4 rounded-lg border bg-muted/30 p-3">
          <p className="text-xs font-medium text-muted-foreground">
            匹配原则: N3/N4级护士负责NRS3级患者, N1/N2级护士负责NRS1/NRS2级患者。当匹配度&lt;60时需要调配人力。
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
