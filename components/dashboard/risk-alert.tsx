"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockPatients } from "@/lib/mock-data"
import { IconAlertCircle } from "@tabler/icons-react"

const highRiskPatients = mockPatients.filter((p) => p.severity === "critical" || p.severity === "severe")

const severityColors = {
  critical: "bg-red-100 text-red-800 border-red-200",
  severe: "bg-orange-100 text-orange-800 border-orange-200",
  moderate: "bg-yellow-100 text-yellow-800 border-yellow-200",
  mild: "bg-green-100 text-green-800 border-green-200",
}

const severityLabels = {
  critical: "危重",
  severe: "重症",
  moderate: "中度",
  mild: "轻度",
}

export function RiskAlert() {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">重点患者关注</h3>
          <p className="text-sm text-muted-foreground">当前 {highRiskPatients.length} 位重症患者需特别照护</p>
        </div>
        <div className="rounded-full bg-orange-100 p-2 text-orange-600">
          <IconAlertCircle className="size-5" />
        </div>
      </div>

      <div className="space-y-3">
        {highRiskPatients.map((patient) => (
          <div key={patient.id} className="rounded-lg border bg-muted/30 p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{patient.name}</h4>
                  <Badge variant="outline" className={severityColors[patient.severity]}>
                    {severityLabels[patient.severity]}
                  </Badge>
                  <span className="text-sm text-muted-foreground">床号: {patient.bedNumber}</span>
                </div>

                <div className="mt-2 space-y-1">
                  <p className="text-sm">
                    <span className="font-medium">病种：</span>
                    <span className="text-muted-foreground">
                      {patient.diseaseType === "coronary_heart_disease"
                        ? "冠心病"
                        : patient.diseaseType === "heart_failure"
                          ? "心力衰竭"
                          : patient.diseaseType}
                    </span>
                  </p>

                  <div className="text-sm">
                    <span className="font-medium">风险因素：</span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {patient.riskFactors.map((risk, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {risk}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="text-sm">
                    <span className="font-medium">照护要点：</span>
                    <ul className="mt-1 list-inside list-disc space-y-0.5 text-muted-foreground">
                      {patient.carePoints.slice(0, 2).map((point, idx) => (
                        <li key={idx}>{point}</li>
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
