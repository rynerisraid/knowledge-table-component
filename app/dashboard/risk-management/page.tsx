import { RiskDashboard } from "@/components/risk-management/risk-dashboard"
import { RiskMatrix } from "@/components/risk-management/risk-matrix"
import { KnowledgeGapAnalysis } from "@/components/risk-management/knowledge-gap-analysis"
import { PreventiveMeasures } from "@/components/risk-management/preventive-measures"

export default function RiskManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">风险管理中心</h2>
        <p className="text-muted-foreground">基于历史不良事件的风险预警与预防指引系统</p>
      </div>

      <RiskDashboard />

      <div className="grid gap-6 lg:grid-cols-2">
        <RiskMatrix />
        <KnowledgeGapAnalysis />
      </div>

      <PreventiveMeasures />
    </div>
  )
}
