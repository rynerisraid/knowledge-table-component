"use client"

import { mockPatients, mockPatientProfiles } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { IconUser, IconBed, IconCalendar, IconPhone } from "@tabler/icons-react"

interface PatientBasicInfoProps {
  patientId: string
}

const severityLabels = {
  critical: "危重",
  severe: "重症",
  moderate: "中等",
  mild: "轻症",
}

const severityColors = {
  critical: "bg-destructive text-destructive-foreground",
  severe: "bg-orange-500 text-white",
  moderate: "bg-yellow-500 text-white",
  mild: "bg-green-500 text-white",
}

const diseaseLabels: Record<string, string> = {
  coronary_heart_disease: "冠心病",
  hypertension: "高血压",
  diabetes: "糖尿病",
  heart_failure: "心力衰竭",
  arrhythmia: "心律失常",
  other: "其他",
}

export function PatientBasicInfo({ patientId }: PatientBasicInfoProps) {
  const patient = mockPatients.find((p) => p.id === patientId)
  const profile = mockPatientProfiles.find((p) => p.patientId === patientId)

  if (!patient || !profile) return null

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <IconUser className="size-5" />
          基础信息
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <IconUser className="size-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold">{patient.name}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{patient.gender === "male" ? "男" : "女"}</span>
              <span>|</span>
              <span>{patient.age}岁</span>
              <span>|</span>
              <span>{profile.nationality}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge className={severityColors[patient.severity]}>{severityLabels[patient.severity]}</Badge>
          <Badge variant="outline">{diseaseLabels[patient.diseaseType]}</Badge>
          <Badge variant="secondary">{patient.nrsAssessment.level}</Badge>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <IconBed className="size-4 text-muted-foreground" />
            <span className="text-muted-foreground">床位号:</span>
            <span className="font-medium">{patient.bedNumber}</span>
            <span className="text-muted-foreground">({patient.bedLocation.zone})</span>
          </div>
          <div className="flex items-center gap-2">
            <IconCalendar className="size-4 text-muted-foreground" />
            <span className="text-muted-foreground">入院日期:</span>
            <span className="font-medium">{patient.admissionDate.toLocaleDateString("zh-CN")}</span>
          </div>
          <div className="flex items-center gap-2">
            <IconPhone className="size-4 text-muted-foreground" />
            <span className="text-muted-foreground">联系电话:</span>
            <span className="font-medium">{profile.phone}</span>
          </div>
        </div>

        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground">现住地址</p>
          <p className="text-sm">{profile.currentAddress}</p>
        </div>
      </CardContent>
    </Card>
  )
}
