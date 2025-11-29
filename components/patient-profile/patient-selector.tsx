"use client"

import { mockPatients, mockPatientProfiles } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { IconAlertTriangle, IconUser } from "@tabler/icons-react"

interface PatientSelectorProps {
  selectedPatientId: string
  onSelectPatient: (id: string) => void
}

export function PatientSelector({ selectedPatientId, onSelectPatient }: PatientSelectorProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {mockPatients.map((patient) => {
            const profile = mockPatientProfiles.find((p) => p.patientId === patient.id)
            const isSelected = selectedPatientId === patient.id

            return (
              <button
                key={patient.id}
                onClick={() => onSelectPatient(patient.id)}
                className={cn(
                  "flex min-w-[180px] items-center gap-3 rounded-lg border p-3 text-left transition-colors",
                  isSelected
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 hover:bg-muted/50",
                )}
              >
                <div
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full",
                    patient.severity === "critical"
                      ? "bg-destructive/10 text-destructive"
                      : patient.severity === "severe"
                        ? "bg-orange-500/10 text-orange-500"
                        : "bg-primary/10 text-primary",
                  )}
                >
                  <IconUser className="size-5" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{patient.name}</span>
                    {profile?.specialFlags.isHighRisk && <IconAlertTriangle className="size-4 text-destructive" />}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{patient.bedNumber}</span>
                    <span>|</span>
                    <span>{patient.age}岁</span>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      "mt-1 text-xs",
                      patient.nrsAssessment.level === "NRS3" && "border-destructive text-destructive",
                      patient.nrsAssessment.level === "NRS2" && "border-orange-500 text-orange-500",
                    )}
                  >
                    {patient.nrsAssessment.level}
                  </Badge>
                </div>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
