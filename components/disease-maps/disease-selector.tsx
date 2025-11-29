"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockWardStatistics } from "@/lib/mock-data"
import { IconHeartbeat } from "@tabler/icons-react"

const diseases = [
  {
    id: "coronary_heart_disease",
    name: "冠心病",
    count: mockWardStatistics.patientsByDisease.coronary_heart_disease,
    color: "bg-red-100 text-red-800 border-red-200",
  },
  {
    id: "hypertension",
    name: "高血压",
    count: mockWardStatistics.patientsByDisease.hypertension,
    color: "bg-orange-100 text-orange-800 border-orange-200",
  },
  {
    id: "heart_failure",
    name: "心力衰竭",
    count: mockWardStatistics.patientsByDisease.heart_failure,
    color: "bg-purple-100 text-purple-800 border-purple-200",
  },
  {
    id: "diabetes",
    name: "糖尿病",
    count: mockWardStatistics.patientsByDisease.diabetes,
    color: "bg-blue-100 text-blue-800 border-blue-200",
  },
]

export function DiseaseSelector() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {diseases.map((disease) => (
        <Card key={disease.id} className="cursor-pointer p-6 transition-all hover:border-primary hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold">{disease.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">在院 {disease.count} 人</p>
            </div>
            <div className="rounded-full bg-primary/10 p-2 text-primary">
              <IconHeartbeat className="size-5" />
            </div>
          </div>
          <Badge className={`mt-3 ${disease.color}`} variant="outline">
            查看图谱
          </Badge>
        </Card>
      ))}
    </div>
  )
}
