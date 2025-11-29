"use client"

import { mockPatientProfiles } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IconStethoscope, IconAlertCircle } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

interface MedicalHistoryCardProps {
  patientId: string
}

const statusLabels: Record<string, string> = {
  controlled: "已控制",
  uncontrolled: "未控制",
  cured: "已治愈",
}

export function MedicalHistoryCard({ patientId }: MedicalHistoryCardProps) {
  const profile = mockPatientProfiles.find((p) => p.patientId === patientId)

  if (!profile) return null

  const { medicalHistory, allergyHistory, medicationHistory } = profile

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <IconStethoscope className="size-5" />
          医疗史
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="chronic" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="chronic" className="text-xs">
              慢性病
            </TabsTrigger>
            <TabsTrigger value="allergy" className="text-xs">
              过敏史
            </TabsTrigger>
            <TabsTrigger value="surgery" className="text-xs">
              手术史
            </TabsTrigger>
            <TabsTrigger value="medication" className="text-xs">
              用药
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chronic" className="mt-3 space-y-2">
            {medicalHistory.chronicDiseases.map((disease, index) => (
              <div key={index} className="rounded-lg border p-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{disease.disease}</span>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs",
                      disease.currentStatus === "controlled" && "border-green-500 text-green-600",
                      disease.currentStatus === "uncontrolled" && "border-destructive text-destructive",
                    )}
                  >
                    {statusLabels[disease.currentStatus]}
                  </Badge>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  <span>确诊: {disease.diagnosisYear}年</span>
                  <span className="mx-2">|</span>
                  <span>{disease.treatment}</span>
                </div>
              </div>
            ))}
            {medicalHistory.familyHistory.length > 0 && (
              <div className="mt-3">
                <p className="mb-2 text-xs font-medium text-muted-foreground">家族史</p>
                <div className="flex flex-wrap gap-1">
                  {medicalHistory.familyHistory.map((item, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {item.disease} ({item.relationship})
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="allergy" className="mt-3 space-y-3">
            {allergyHistory.hasDrugAllergy && (
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <IconAlertCircle className="size-4 text-destructive" />
                  <span className="text-sm font-medium text-destructive">药物过敏</span>
                </div>
                {allergyHistory.drugAllergies.map((allergy, i) => (
                  <div key={i} className="rounded-lg border border-destructive/30 bg-destructive/5 p-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{allergy.drugName}</span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-xs",
                          allergy.severity === "severe" && "border-destructive text-destructive",
                        )}
                      >
                        {allergy.severity === "severe" ? "严重" : allergy.severity === "moderate" ? "中度" : "轻度"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{allergy.reaction}</p>
                  </div>
                ))}
              </div>
            )}
            {allergyHistory.hasFoodAllergy && (
              <div>
                <p className="mb-2 text-sm font-medium">食物过敏</p>
                <div className="flex flex-wrap gap-1">
                  {allergyHistory.foodAllergies.map((food, i) => (
                    <Badge key={i} variant="secondary">
                      {food}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            {!allergyHistory.hasDrugAllergy && !allergyHistory.hasFoodAllergy && !allergyHistory.hasOtherAllergy && (
              <p className="text-sm text-muted-foreground">无已知过敏史</p>
            )}
          </TabsContent>

          <TabsContent value="surgery" className="mt-3 space-y-2">
            {medicalHistory.surgicalHistory.length > 0 ? (
              medicalHistory.surgicalHistory.map((surgery, index) => (
                <div key={index} className="rounded-lg border p-2">
                  <p className="font-medium">{surgery.procedure}</p>
                  <div className="mt-1 text-xs text-muted-foreground">
                    <span>{surgery.year}年</span>
                    <span className="mx-2">|</span>
                    <span>{surgery.hospital}</span>
                  </div>
                  {surgery.complications && (
                    <Badge variant="outline" className="mt-1 text-xs border-orange-500 text-orange-600">
                      并发症: {surgery.complications}
                    </Badge>
                  )}
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">无手术史</p>
            )}
          </TabsContent>

          <TabsContent value="medication" className="mt-3 space-y-2">
            <p className="mb-2 text-xs font-medium text-muted-foreground">当前用药</p>
            {medicationHistory.currentMedications.map((med, index) => (
              <div key={index} className="rounded-lg bg-muted/50 p-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{med.name}</span>
                  <span className="text-xs text-muted-foreground">{med.dosage}</span>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  <span>{med.frequency}</span>
                  <span className="mx-2">|</span>
                  <span>{med.purpose}</span>
                </div>
              </div>
            ))}
            {medicationHistory.herbMedicineUse && (
              <Badge variant="outline" className="mt-2">
                使用中草药
              </Badge>
            )}
            {medicationHistory.supplementUse.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {medicationHistory.supplementUse.map((sup, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {sup}
                  </Badge>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
