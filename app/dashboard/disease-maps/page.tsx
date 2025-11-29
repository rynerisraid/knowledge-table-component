import { DiseaseCareMapDetail } from "@/components/disease-maps/disease-care-map-detail"
import { DiseaseSelector } from "@/components/disease-maps/disease-selector"
import { CommonMistakes } from "@/components/disease-maps/common-mistakes"
import { RequiredSkills } from "@/components/disease-maps/required-skills"

export default function DiseaseMapsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">病种照护图谱</h2>
        <p className="text-muted-foreground">详细的疾病照护要点、风险识别与常见错误分析</p>
      </div>

      <DiseaseSelector />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DiseaseCareMapDetail />
        </div>
        <div className="space-y-6">
          <CommonMistakes />
          <RequiredSkills />
        </div>
      </div>
    </div>
  )
}
