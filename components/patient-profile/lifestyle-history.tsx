"use client"

import { mockPatientProfiles } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { IconSmoking, IconGlass, IconRun, IconMoon } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

interface LifestyleHistoryProps {
  patientId: string
}

const smokingLabels: Record<string, string> = {
  never: "从不吸烟",
  former: "已戒烟",
  current: "目前吸烟",
}

const drinkingLabels: Record<string, string> = {
  never: "从不饮酒",
  occasional: "偶尔饮酒",
  regular: "规律饮酒",
  heavy: "重度饮酒",
  former: "已戒酒",
}

const exerciseLabels: Record<string, string> = {
  never: "从不运动",
  occasional: "偶尔运动",
  regular: "规律运动",
  daily: "每日运动",
}

const sleepLabels: Record<string, string> = {
  good: "良好",
  fair: "一般",
  poor: "较差",
  insomnia: "失眠",
}

const stressLabels: Record<string, string> = {
  low: "低",
  moderate: "中等",
  high: "高",
  severe: "严重",
}

export function LifestyleHistory({ patientId }: LifestyleHistoryProps) {
  const profile = mockPatientProfiles.find((p) => p.patientId === patientId)

  if (!profile) return null

  const { smokingHistory, drinkingHistory, lifestyleHabits } = profile

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <IconRun className="size-5" />
          生活习惯史
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 吸烟史 */}
        <div className="rounded-lg border p-3">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <IconSmoking className="size-4 text-muted-foreground" />
              <span className="text-sm font-medium">吸烟史</span>
            </div>
            <Badge
              variant="outline"
              className={cn(
                smokingHistory.status === "current" && "border-destructive text-destructive",
                smokingHistory.status === "former" && "border-yellow-500 text-yellow-600",
                smokingHistory.status === "never" && "border-green-500 text-green-600",
              )}
            >
              {smokingLabels[smokingHistory.status]}
            </Badge>
          </div>
          {smokingHistory.status !== "never" && (
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
              {smokingHistory.yearsOfSmoking && (
                <div className="rounded bg-muted/50 p-2">
                  <p className="text-xs text-muted-foreground">吸烟年限</p>
                  <p className="font-medium">{smokingHistory.yearsOfSmoking}年</p>
                </div>
              )}
              {smokingHistory.cigarettesPerDay && (
                <div className="rounded bg-muted/50 p-2">
                  <p className="text-xs text-muted-foreground">每日量</p>
                  <p className="font-medium">{smokingHistory.cigarettesPerDay}支</p>
                </div>
              )}
              {smokingHistory.packYears && (
                <div className="rounded bg-muted/50 p-2">
                  <p className="text-xs text-muted-foreground">包年数</p>
                  <p className="font-medium">{smokingHistory.packYears}</p>
                </div>
              )}
              {smokingHistory.quitDate && (
                <div className="rounded bg-muted/50 p-2">
                  <p className="text-xs text-muted-foreground">戒烟日期</p>
                  <p className="font-medium">{smokingHistory.quitDate.toLocaleDateString("zh-CN")}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 饮酒史 */}
        <div className="rounded-lg border p-3">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <IconGlass className="size-4 text-muted-foreground" />
              <span className="text-sm font-medium">饮酒史</span>
            </div>
            <Badge
              variant="outline"
              className={cn(
                drinkingHistory.status === "heavy" && "border-destructive text-destructive",
                drinkingHistory.status === "regular" && "border-orange-500 text-orange-600",
                drinkingHistory.status === "occasional" && "border-yellow-500 text-yellow-600",
                (drinkingHistory.status === "never" || drinkingHistory.status === "former") &&
                  "border-green-500 text-green-600",
              )}
            >
              {drinkingLabels[drinkingHistory.status]}
            </Badge>
          </div>
          {drinkingHistory.status !== "never" && (
            <div className="mt-2 space-y-2 text-sm">
              {drinkingHistory.alcoholType && drinkingHistory.alcoholType.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {drinkingHistory.alcoholType.map((type, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {type}
                    </Badge>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-2 gap-2">
                {drinkingHistory.frequencyPerWeek !== undefined && (
                  <div className="rounded bg-muted/50 p-2">
                    <p className="text-xs text-muted-foreground">每周频次</p>
                    <p className="font-medium">{drinkingHistory.frequencyPerWeek}次</p>
                  </div>
                )}
                {drinkingHistory.amountPerTime && (
                  <div className="rounded bg-muted/50 p-2">
                    <p className="text-xs text-muted-foreground">每次量</p>
                    <p className="font-medium">{drinkingHistory.amountPerTime}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 运动和睡眠 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2">
              <IconRun className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">运动频率</span>
            </div>
            <p className="mt-1 font-medium">{exerciseLabels[lifestyleHabits.exerciseFrequency]}</p>
            {lifestyleHabits.exerciseType && lifestyleHabits.exerciseType.length > 0 && (
              <p className="mt-1 text-xs text-muted-foreground">{lifestyleHabits.exerciseType.join("、")}</p>
            )}
          </div>
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2">
              <IconMoon className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">睡眠质量</span>
            </div>
            <p className="mt-1 font-medium">{sleepLabels[lifestyleHabits.sleepQuality]}</p>
            <p className="mt-1 text-xs text-muted-foreground">每日{lifestyleHabits.sleepHoursPerDay}小时</p>
          </div>
        </div>

        {/* 压力水平和饮食 */}
        <div className="flex flex-wrap gap-2">
          <Badge
            variant="outline"
            className={cn(
              lifestyleHabits.stressLevel === "severe" && "border-destructive text-destructive",
              lifestyleHabits.stressLevel === "high" && "border-orange-500 text-orange-600",
            )}
          >
            压力: {stressLabels[lifestyleHabits.stressLevel]}
          </Badge>
          {lifestyleHabits.dietRestrictions &&
            lifestyleHabits.dietRestrictions.map((diet, i) => (
              <Badge key={i} variant="secondary">
                {diet}
              </Badge>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}
