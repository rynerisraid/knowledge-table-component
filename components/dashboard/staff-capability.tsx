"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockNurseStaff, mockWardStatistics } from "@/lib/mock-data"
import { Progress } from "@/components/ui/progress"

const nurseLevelLabels = {
  N0: "新入职",
  N1: "初级",
  N2: "中级",
  N3: "高级",
  N4: "专家",
}

const nurseLevelColors = {
  N0: "bg-gray-100 text-gray-800",
  N1: "bg-blue-100 text-blue-800",
  N2: "bg-green-100 text-green-800",
  N3: "bg-purple-100 text-purple-800",
  N4: "bg-orange-100 text-orange-800",
}

export function StaffCapability() {
  const totalNurses = Object.values(mockWardStatistics.nursesByLevel).reduce((a, b) => a + b, 0)

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* 护理人员能力层级分布 */}
      <Card className="p-6">
        <h3 className="mb-6 text-lg font-semibold">护理人员能力层级</h3>
        <div className="space-y-4">
          {Object.entries(mockWardStatistics.nursesByLevel).map(([level, count]) => {
            const percentage = (count / totalNurses) * 100
            return (
              <div key={level}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={nurseLevelColors[level as keyof typeof nurseLevelColors]}>
                      {level}
                    </Badge>
                    <span className="text-sm font-medium">
                      {nurseLevelLabels[level as keyof typeof nurseLevelLabels]}
                    </span>
                  </div>
                  <span className="text-sm font-semibold">
                    {count} 人 ({percentage.toFixed(0)}%)
                  </span>
                </div>
                <Progress value={percentage} className="h-2" />
              </div>
            )
          })}
        </div>
      </Card>

      {/* 在岗护士详情 */}
      <Card className="p-6">
        <h3 className="mb-6 text-lg font-semibold">在岗护士详情</h3>
        <div className="space-y-4">
          {mockNurseStaff.map((nurse) => (
            <div key={nurse.id} className="rounded-lg border bg-muted/30 p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{nurse.name}</h4>
                    <Badge variant="outline" className={nurseLevelColors[nurse.level]}>
                      {nurseLevelLabels[nurse.level]}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">工作经验: {nurse.yearsOfExperience} 年</p>
                  <p className="mt-1 text-sm text-muted-foreground">负责患者: {nurse.currentPatients.length} 人</p>

                  {nurse.knowledgeGaps.length > 0 && (
                    <div className="mt-2">
                      <p className="text-xs font-medium text-orange-600">知识盲区:</p>
                      <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                        {nurse.knowledgeGaps.map((gap, idx) => (
                          <li key={idx}>• {gap}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
