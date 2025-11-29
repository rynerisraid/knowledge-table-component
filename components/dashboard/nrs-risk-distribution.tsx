"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockPatients } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { IconAlertCircle, IconShieldCheck } from "@tabler/icons-react"
import { Progress } from "@/components/ui/progress"

export function NRSRiskDistribution() {
  // 统计NRS评分分布
  const nrsStats = mockPatients.reduce(
    (acc, patient) => {
      acc[patient.nrsAssessment.level] = (acc[patient.nrsAssessment.level] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const nrs3Count = nrsStats["NRS3"] || 0
  const nrs2Count = nrsStats["NRS2"] || 0
  const nrs1Count = nrsStats["NRS1"] || 0
  const total = nrs3Count + nrs2Count + nrs1Count

  const nrs3Percent = total > 0 ? Math.round((nrs3Count / total) * 100) : 0
  const nrs2Percent = total > 0 ? Math.round((nrs2Count / total) * 100) : 0
  const nrs1Percent = total > 0 ? Math.round((nrs1Count / total) * 100) : 0

  // 获取高风险患者详情
  const highRiskPatients = mockPatients.filter((p) => p.nrsAssessment.level === "NRS3")

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <IconShieldCheck className="size-5" />
          NRS风险评估分布
        </CardTitle>
        <CardDescription>基于NRS评分系统的患者风险分级统计</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* NRS3 高风险 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="destructive">NRS3 高风险</Badge>
                <span className="text-sm text-muted-foreground">(7-10分)</span>
              </div>
              <span className="text-sm font-semibold">
                {nrs3Count} 人 ({nrs3Percent}%)
              </span>
            </div>
            <Progress value={nrs3Percent} className="h-3 [&>div]:bg-red-500" />
            <p className="text-xs text-muted-foreground">需重点监护,配置高年资护士</p>
          </div>

          {/* NRS2 中风险 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">NRS2 中风险</Badge>
                <span className="text-sm text-muted-foreground">(4-6分)</span>
              </div>
              <span className="text-sm font-semibold">
                {nrs2Count} 人 ({nrs2Percent}%)
              </span>
            </div>
            <Progress value={nrs2Percent} className="h-3 [&>div]:bg-yellow-500" />
            <p className="text-xs text-muted-foreground">常规监护,注意病情变化</p>
          </div>

          {/* NRS1 低风险 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">NRS1 低风险</Badge>
                <span className="text-sm text-muted-foreground">(0-3分)</span>
              </div>
              <span className="text-sm font-semibold">
                {nrs1Count} 人 ({nrs1Percent}%)
              </span>
            </div>
            <Progress value={nrs1Percent} className="h-3 [&>div]:bg-green-500" />
            <p className="text-xs text-muted-foreground">基础护理,准备出院</p>
          </div>

          {/* 高风险患者列表 */}
          {highRiskPatients.length > 0 && (
            <div className="rounded-lg border bg-red-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-red-700">
                <IconAlertCircle className="size-4" />
                <span>当前高风险患者 ({highRiskPatients.length}人)</span>
              </div>
              <div className="space-y-2">
                {highRiskPatients.map((patient) => (
                  <div key={patient.id} className="rounded-lg bg-white p-3 text-sm">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">
                          {patient.name} - {patient.bedNumber}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          NRS评分: {patient.nrsAssessment.score}分 | Braden: {patient.nrsAssessment.bradenScore} |
                          Morse: {patient.nrsAssessment.morseScore}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {patient.diseaseType === "coronary_heart_disease" && "冠心病"}
                        {patient.diseaseType === "heart_failure" && "心力衰竭"}
                        {patient.diseaseType === "arrhythmia" && "心律失常"}
                      </Badge>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {patient.riskFactors.map((risk, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {risk}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 评估说明 */}
          <div className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
            <p className="font-medium">NRS评分标准:</p>
            <ul className="mt-2 ml-4 list-disc space-y-1">
              <li>0-3分: 低风险,基础护理</li>
              <li>4-6分: 中风险,加强观察</li>
              <li>7-10分: 高风险,重点监护</li>
            </ul>
            <p className="mt-2">配合Braden压疮评分和Morse跌倒评分进行综合风险评估</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
