"use client"

import { mockPatientProfiles } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { IconUsers, IconPhone, IconHeart, IconCurrencyYuan } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

interface FamilySupportCardProps {
  patientId: string
}

const supportLevelLabels: Record<string, string> = {
  strong: "强",
  moderate: "中等",
  weak: "薄弱",
  none: "无",
}

const supportLevelColors: Record<string, string> = {
  strong: "bg-green-500",
  moderate: "bg-yellow-500",
  weak: "bg-orange-500",
  none: "bg-destructive",
}

const economicLabels: Record<string, string> = {
  wealthy: "富裕",
  comfortable: "小康",
  average: "一般",
  difficult: "困难",
  poor: "贫困",
}

const emotionalLabels: Record<string, string> = {
  excellent: "优秀",
  good: "良好",
  fair: "一般",
  poor: "差",
}

export function FamilySupportCard({ patientId }: FamilySupportCardProps) {
  const profile = mockPatientProfiles.find((p) => p.patientId === patientId)

  if (!profile) return null

  const { familySupport } = profile
  const supportScore =
    familySupport.supportLevel === "strong"
      ? 100
      : familySupport.supportLevel === "moderate"
        ? 70
        : familySupport.supportLevel === "weak"
          ? 40
          : 10

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <IconUsers className="size-5" />
            家庭支持系统
          </CardTitle>
          <Badge className={cn("text-white", supportLevelColors[familySupport.supportLevel])}>
            {supportLevelLabels[familySupport.supportLevel]}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 支持度评分 */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">家庭支持度</span>
            <span className="font-medium">{supportScore}%</span>
          </div>
          <Progress
            value={supportScore}
            className={cn(
              "h-2",
              supportScore >= 70
                ? "[&>div]:bg-green-500"
                : supportScore >= 40
                  ? "[&>div]:bg-yellow-500"
                  : "[&>div]:bg-destructive",
            )}
          />
        </div>

        {/* 主要照护者 */}
        <div className="rounded-lg border p-3">
          <p className="mb-2 text-xs font-medium text-muted-foreground">主要照护者</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">{familySupport.primaryCaregiver.name}</p>
              <p className="text-sm text-muted-foreground">{familySupport.primaryCaregiver.relationship}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-sm">
                <IconPhone className="size-3" />
                {familySupport.primaryCaregiver.phone}
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "mt-1 text-xs",
                  familySupport.primaryCaregiver.canProvideFullTimeCare
                    ? "border-green-500 text-green-500"
                    : "border-orange-500 text-orange-500",
                )}
              >
                {familySupport.primaryCaregiver.canProvideFullTimeCare ? "可全职照护" : "无法全职照护"}
              </Badge>
            </div>
          </div>
        </div>

        {/* 其他联系人 */}
        {familySupport.secondaryContacts.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-medium text-muted-foreground">其他联系人</p>
            <div className="space-y-2">
              {familySupport.secondaryContacts.map((contact, index) => (
                <div key={index} className="flex items-center justify-between rounded-lg bg-muted/50 p-2 text-sm">
                  <span>
                    {contact.name} ({contact.relationship})
                  </span>
                  <span className="text-muted-foreground">{contact.phone}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 家庭情况指标 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-muted/50 p-3 text-center">
            <IconCurrencyYuan className="mx-auto size-5 text-muted-foreground" />
            <p className="mt-1 text-xs text-muted-foreground">经济状况</p>
            <p className="font-medium">{economicLabels[familySupport.economicStatus]}</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3 text-center">
            <IconHeart className="mx-auto size-5 text-muted-foreground" />
            <p className="mt-1 text-xs text-muted-foreground">情感支持</p>
            <p className="font-medium">{emotionalLabels[familySupport.emotionalSupport]}</p>
          </div>
        </div>

        {/* 额外标记 */}
        <div className="flex flex-wrap gap-2">
          <Badge variant={familySupport.hasNursingExperience ? "default" : "secondary"}>
            {familySupport.hasNursingExperience ? "有护理经验" : "无护理经验"}
          </Badge>
          <Badge variant="outline">家庭成员: {familySupport.familyMemberCount}人</Badge>
        </div>
      </CardContent>
    </Card>
  )
}
