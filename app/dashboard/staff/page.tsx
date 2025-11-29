import { StaffOverview } from "@/components/staff/staff-overview"
import { StaffList } from "@/components/staff/staff-list"
import { CapabilityMatrix } from "@/components/staff/capability-matrix"
import { TrainingRecommendations } from "@/components/staff/training-recommendations"

export default function StaffPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">护理团队管理</h2>
        <p className="text-muted-foreground">护理人员能力评估、工作负荷分析与培训管理</p>
      </div>

      <StaffOverview />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <StaffList />
        </div>
        <div className="space-y-6">
          <CapabilityMatrix />
          <TrainingRecommendations />
        </div>
      </div>
    </div>
  )
}
