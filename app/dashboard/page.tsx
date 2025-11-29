import { Suspense } from "react"
import { WardOverview } from "@/components/dashboard/ward-overview"
import { PatientDistribution } from "@/components/dashboard/patient-distribution"
import { StaffCapability } from "@/components/dashboard/staff-capability"
import { RiskAlert } from "@/components/dashboard/risk-alert"
import { WardHeatmap } from "@/components/dashboard/ward-heatmap"
import { NursePatientMatrix } from "@/components/dashboard/nurse-patient-matrix"
import { TimeRiskTimeline } from "@/components/dashboard/time-risk-timeline"
import { NRSRiskDistribution } from "@/components/dashboard/nrs-risk-distribution"
import { StaffWorkloadBalance } from "@/components/dashboard/staff-workload-balance"

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      {/* 病房总览 - 核心指标卡片 */}
      <Suspense fallback={<div className="text-center">加载中...</div>}>
        <WardOverview />
      </Suspense>

      {/* 患者分布与风险预警 */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Suspense fallback={<div className="text-center">加载中...</div>}>
          <PatientDistribution />
        </Suspense>
        <Suspense fallback={<div className="text-center">加载中...</div>}>
          <RiskAlert />
        </Suspense>
      </div>

      <Suspense fallback={<div className="text-center">加载中...</div>}>
        <NRSRiskDistribution />
      </Suspense>

      {/* 病房热力图 - 空间风险可视化 */}
      <Suspense fallback={<div className="text-center">加载中...</div>}>
        <WardHeatmap />
      </Suspense>

      {/* 护士-患者匹配矩阵 - 人力资源配置 */}
      <Suspense fallback={<div className="text-center">加载中...</div>}>
        <NursePatientMatrix />
      </Suspense>

      <Suspense fallback={<div className="text-center">加载中...</div>}>
        <StaffWorkloadBalance />
      </Suspense>

      {/* 24小时风险时间轴 - 时间风险管理 */}
      <Suspense fallback={<div className="text-center">加载中...</div>}>
        <TimeRiskTimeline />
      </Suspense>

      {/* 护理人员能力分析 */}
      <Suspense fallback={<div className="text-center">加载中...</div>}>
        <StaffCapability />
      </Suspense>
    </div>
  )
}
