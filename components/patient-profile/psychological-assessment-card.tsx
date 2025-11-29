"use client"

import { mockPatientProfiles } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { IconBrain, IconMoodSad, IconMoodNervous, IconHandStop } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

interface PsychologicalAssessmentCardProps {
  patientId: string
}

const levelLabels: Record<string, string> = {
  none: "无",
  mild: "轻度",
  moderate: "中度",
  severe: "重度",
}

const copingLabels: Record<string, string> = {
  positive: "积极",
  neutral: "中性",
  negative: "消极",
}

const acceptanceLabels: Record<string, string> = {
  full: "完全接受",
  partial: "部分接受",
  denial: "否认",
}

const complianceLabels: Record<string, string> = {
  excellent: "优秀",
  good: "良好",
  fair: "一般",
  poor: "差",
}

export function PsychologicalAssessmentCard({ patientId }: PsychologicalAssessmentCardProps) {
  const profile = mockPatientProfiles.find((p) => p.patientId === patientId)

  if (!profile) return null

  const { psychologicalAssessment } = profile

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <IconBrain className="size-5" />
          心理评估
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 焦虑和抑郁 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2">
              <IconMoodNervous className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">焦虑程度</span>
            </div>
            <p
              className={cn(
                "mt-1 text-sm font-medium",
                psychologicalAssessment.anxietyLevel === "severe" && "text-destructive",
                psychologicalAssessment.anxietyLevel === "moderate" && "text-orange-600",
              )}
            >
              {levelLabels[psychologicalAssessment.anxietyLevel]}
            </p>
          </div>
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2">
              <IconMoodSad className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">抑郁程度</span>
            </div>
            <p
              className={cn(
                "mt-1 text-sm font-medium",
                psychologicalAssessment.depressionLevel === "severe" && "text-destructive",
                psychologicalAssessment.depressionLevel === "moderate" && "text-orange-600",
              )}
            >
              {levelLabels[psychologicalAssessment.depressionLevel]}
            </p>
          </div>
        </div>

        {/* 应对方式和疾病接受 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-muted/50 p-3">
            <span className="text-xs text-muted-foreground">应对方式</span>
            <p
              className={cn(
                "mt-1 text-sm font-medium",
                psychologicalAssessment.copingStyle === "positive" && "text-green-600",
                psychologicalAssessment.copingStyle === "negative" && "text-destructive",
              )}
            >
              {copingLabels[psychologicalAssessment.copingStyle]}
            </p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <span className="text-xs text-muted-foreground">疾病接受</span>
            <p
              className={cn(
                "mt-1 text-sm font-medium",
                psychologicalAssessment.diseaseAcceptance === "denial" && "text-destructive",
              )}
            >
              {acceptanceLabels[psychologicalAssessment.diseaseAcceptance]}
            </p>
          </div>
        </div>

        {/* 依从性 */}
        <div className="rounded-lg border p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <IconHandStop className="size-4 text-muted-foreground" />
              <span className="text-sm">治疗依从性</span>
            </div>
            <Badge
              variant="outline"
              className={cn(
                psychologicalAssessment.complianceLevel === "excellent" && "border-green-500 text-green-600",
                psychologicalAssessment.complianceLevel === "good" && "border-primary text-primary",
                psychologicalAssessment.complianceLevel === "poor" && "border-destructive text-destructive",
              )}
            >
              {complianceLabels[psychologicalAssessment.complianceLevel]}
            </Badge>
          </div>
        </div>

        {/* 特殊顾虑 */}
        {psychologicalAssessment.specialConcerns && psychologicalAssessment.specialConcerns.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-medium text-muted-foreground">特殊顾虑</p>
            <div className="flex flex-wrap gap-2">
              {psychologicalAssessment.specialConcerns.map((concern, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {concern}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
