"use client"

import { mockPatientProfiles } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { IconActivity, IconEye, IconEar, IconWalk } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

interface FunctionalAssessmentCardProps {
  patientId: string
}

const adlLabels: Record<string, string> = {
  independent: "完全独立",
  mild_dependent: "轻度依赖",
  moderate_dependent: "中度依赖",
  severe_dependent: "重度依赖",
  total_dependent: "完全依赖",
}

const mobilityLabels: Record<string, string> = {
  independent: "独立行走",
  cane: "使用拐杖",
  walker: "使用助行器",
  wheelchair: "轮椅",
  bedridden: "卧床",
}

const cognitiveLabels: Record<string, string> = {
  normal: "正常",
  mild_impairment: "轻度障碍",
  moderate_impairment: "中度障碍",
  severe_impairment: "重度障碍",
}

const sensoryLabels: Record<string, string> = {
  normal: "正常",
  mild_impairment: "轻度障碍",
  moderate_impairment: "中度障碍",
  severe_impairment: "重度障碍",
  blind: "失明",
  deaf: "失聪",
}

export function FunctionalAssessmentCard({ patientId }: FunctionalAssessmentCardProps) {
  const profile = mockPatientProfiles.find((p) => p.patientId === patientId)

  if (!profile) return null

  const { functionalAssessment } = profile

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <IconActivity className="size-5" />
          功能评估
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* ADL评分 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">日常生活活动能力 (ADL)</span>
            <span
              className={cn(
                "text-sm font-bold",
                functionalAssessment.adlScore >= 80
                  ? "text-green-600"
                  : functionalAssessment.adlScore >= 60
                    ? "text-yellow-600"
                    : functionalAssessment.adlScore >= 40
                      ? "text-orange-600"
                      : "text-destructive",
              )}
            >
              {functionalAssessment.adlScore}分
            </span>
          </div>
          <Progress
            value={functionalAssessment.adlScore}
            className={cn(
              "h-2",
              functionalAssessment.adlScore >= 80
                ? "[&>div]:bg-green-500"
                : functionalAssessment.adlScore >= 60
                  ? "[&>div]:bg-yellow-500"
                  : functionalAssessment.adlScore >= 40
                    ? "[&>div]:bg-orange-500"
                    : "[&>div]:bg-destructive",
            )}
          />
          <p className="text-xs text-muted-foreground">{adlLabels[functionalAssessment.adlLevel]}</p>
        </div>

        {/* 行动状态 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2">
              <IconWalk className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">行动状态</span>
            </div>
            <p className="mt-1 text-sm font-medium">{mobilityLabels[functionalAssessment.mobilityStatus]}</p>
          </div>
          <div className="rounded-lg border p-3">
            <span className="text-xs text-muted-foreground">认知状态</span>
            <p className="mt-1 text-sm font-medium">{cognitiveLabels[functionalAssessment.cognitiveStatus]}</p>
          </div>
        </div>

        {/* 感官功能 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-muted/50 p-3">
            <div className="flex items-center gap-2">
              <IconEye className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">视力</span>
            </div>
            <p className="mt-1 text-sm font-medium">{sensoryLabels[functionalAssessment.visionStatus]}</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <div className="flex items-center gap-2">
              <IconEar className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">听力</span>
            </div>
            <p className="mt-1 text-sm font-medium">{sensoryLabels[functionalAssessment.hearingStatus]}</p>
          </div>
        </div>

        {/* 沟通能力 */}
        <div className="rounded-lg border p-3">
          <span className="text-xs text-muted-foreground">沟通能力</span>
          <p className="mt-1 text-sm font-medium">
            {functionalAssessment.communicationAbility === "normal"
              ? "正常"
              : functionalAssessment.communicationAbility === "mild_difficulty"
                ? "轻度困难"
                : functionalAssessment.communicationAbility === "moderate_difficulty"
                  ? "中度困难"
                  : "重度困难"}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
