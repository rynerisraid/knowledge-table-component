"use client"

import { mockPatientProfiles } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { IconId, IconSchool, IconBriefcase, IconHome, IconShieldCheck } from "@tabler/icons-react"

interface DemographicInfoProps {
  patientId: string
}

const educationLabels: Record<string, string> = {
  illiterate: "文盲",
  primary: "小学",
  junior_high: "初中",
  senior_high: "高中/中专",
  college: "大专",
  bachelor: "本科",
  master: "硕士",
  doctor: "博士",
}

const maritalLabels: Record<string, string> = {
  unmarried: "未婚",
  married: "已婚",
  divorced: "离异",
  widowed: "丧偶",
}

const insuranceLabels: Record<string, string> = {
  urban_employee: "城镇职工医保",
  urban_resident: "城镇居民医保",
  new_rural: "新农合",
  commercial: "商业保险",
  self_pay: "自费",
  mixed: "混合",
}

const livingLabels: Record<string, string> = {
  alone: "独居",
  with_spouse: "与配偶同住",
  with_children: "与子女同住",
  with_family: "与大家庭同住",
  nursing_home: "养老院",
}

const occupationLabels: Record<string, string> = {
  employed: "在职",
  retired: "退休",
  unemployed: "无业",
  farmer: "农民",
  self_employed: "自由职业",
}

export function DemographicInfo({ patientId }: DemographicInfoProps) {
  const profile = mockPatientProfiles.find((p) => p.patientId === patientId)

  if (!profile) return null

  const infoItems = [
    { icon: IconSchool, label: "学历", value: educationLabels[profile.education] },
    { icon: IconId, label: "婚姻状况", value: maritalLabels[profile.maritalStatus] },
    {
      icon: IconBriefcase,
      label: "职业状态",
      value: `${profile.occupation} (${occupationLabels[profile.occupationStatus]})`,
    },
    { icon: IconHome, label: "居住状态", value: livingLabels[profile.livingStatus] },
    { icon: IconShieldCheck, label: "医保类型", value: insuranceLabels[profile.insuranceType] },
  ]

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <IconId className="size-5" />
          人口统计学信息
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {infoItems.map((item, index) => (
            <div key={index} className="flex items-start gap-3">
              <item.icon className="mt-0.5 size-4 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-sm font-medium">{item.value}</p>
              </div>
            </div>
          ))}
          {profile.religion && (
            <div className="flex items-start gap-3">
              <IconId className="mt-0.5 size-4 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">宗教信仰</p>
                <p className="text-sm font-medium">{profile.religion}</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
