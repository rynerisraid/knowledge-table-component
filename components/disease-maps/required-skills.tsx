"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockDiseaseCareMap } from "@/lib/mock-data"
import { IconCertificate } from "@tabler/icons-react"

export function RequiredSkills() {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-full bg-blue-100 p-2 text-blue-600">
          <IconCertificate className="size-4" />
        </div>
        <h3 className="font-semibold">必备技能</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {mockDiseaseCareMap.requiredSkills.map((skill, idx) => (
          <Badge key={idx} variant="outline" className="bg-blue-50 text-blue-800">
            {skill}
          </Badge>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-muted p-3">
        <p className="text-xs text-muted-foreground">护理团队需掌握的核心能力</p>
      </div>
    </Card>
  )
}
