"use client"

import { mockPatientProfiles } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { IconHeart, IconMessage, IconCalendar, IconSalad } from "@tabler/icons-react"

interface CarePreferencesCardProps {
  patientId: string
}

export function CarePreferencesCard({ patientId }: CarePreferencesCardProps) {
  const profile = mockPatientProfiles.find((p) => p.patientId === patientId)

  if (!profile) return null

  const { carePreferences } = profile

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <IconHeart className="size-5" />
          照护偏好
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 沟通方式 */}
        <div className="rounded-lg border p-3">
          <div className="flex items-center gap-2">
            <IconMessage className="size-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">沟通偏好</span>
          </div>
          <p className="mt-1 text-sm font-medium">{carePreferences.preferredCommunicationStyle}</p>
        </div>

        {/* 探视偏好 */}
        {carePreferences.visitingPreferences && (
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2">
              <IconCalendar className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">探视偏好</span>
            </div>
            <p className="mt-1 text-sm font-medium">{carePreferences.visitingPreferences}</p>
          </div>
        )}

        {/* 饮食偏好 */}
        {carePreferences.dietaryPreferences && carePreferences.dietaryPreferences.length > 0 && (
          <div>
            <div className="mb-2 flex items-center gap-2">
              <IconSalad className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">饮食偏好</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {carePreferences.dietaryPreferences.map((pref, index) => (
                <Badge key={index} variant="secondary">
                  {pref}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* 文化考量 */}
        {carePreferences.culturalConsiderations && (
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-xs text-muted-foreground">文化/宗教考量</p>
            <p className="mt-1 text-sm">{carePreferences.culturalConsiderations}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
