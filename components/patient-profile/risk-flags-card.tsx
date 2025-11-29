"use client"

import { mockPatientProfiles } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { IconFlag, IconCheck, IconX } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

interface RiskFlagsCardProps {
  patientId: string
}

export function RiskFlagsCard({ patientId }: RiskFlagsCardProps) {
  const profile = mockPatientProfiles.find((p) => p.patientId === patientId)

  if (!profile) return null

  const { specialFlags } = profile

  const flags = [
    { key: "isHighRisk", label: "高风险患者", value: specialFlags.isHighRisk, critical: true },
    { key: "hasInfectiousDisease", label: "传染病", value: specialFlags.hasInfectiousDisease, critical: true },
    { key: "isDNR", label: "放弃抢救", value: specialFlags.isDNR, critical: true },
    { key: "needsInterpreter", label: "需要翻译", value: specialFlags.needsInterpreter, critical: false },
    { key: "hasAdvanceDirective", label: "预先指示", value: specialFlags.hasAdvanceDirective, critical: false },
    { key: "isVIP", label: "VIP患者", value: specialFlags.isVIP, critical: false },
    { key: "hasLegalGuardian", label: "法定监护人", value: specialFlags.hasLegalGuardian, critical: false },
  ]

  const activeFlags = flags.filter((f) => f.value)
  const criticalFlags = activeFlags.filter((f) => f.critical)

  return (
    <Card className={cn(criticalFlags.length > 0 && "border-destructive/50")}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <IconFlag className="size-5" />
          特殊标记
          {criticalFlags.length > 0 && (
            <span className="ml-auto rounded-full bg-destructive px-2 py-0.5 text-xs text-destructive-foreground">
              {criticalFlags.length}个关键标记
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {flags.map((flag) => (
            <div
              key={flag.key}
              className={cn(
                "flex items-center justify-between rounded-lg p-2",
                flag.value && flag.critical && "bg-destructive/10",
                flag.value && !flag.critical && "bg-primary/10",
                !flag.value && "bg-muted/50",
              )}
            >
              <span
                className={cn(
                  "text-sm",
                  flag.value && flag.critical && "font-medium text-destructive",
                  flag.value && !flag.critical && "font-medium",
                )}
              >
                {flag.label}
              </span>
              {flag.value ? (
                <IconCheck className={cn("size-4", flag.critical ? "text-destructive" : "text-green-600")} />
              ) : (
                <IconX className="size-4 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
