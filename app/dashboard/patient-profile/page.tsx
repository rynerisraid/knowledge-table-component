"use client"

import { useState } from "react"
import { mockPatients } from "@/lib/mock-data"
import { PatientSelector } from "@/components/patient-profile/patient-selector"
import { PatientBasicInfo } from "@/components/patient-profile/patient-basic-info"
import { DemographicInfo } from "@/components/patient-profile/demographic-info"
import { FamilySupportCard } from "@/components/patient-profile/family-support-card"
import { LifestyleHistory } from "@/components/patient-profile/lifestyle-history"
import { MedicalHistoryCard } from "@/components/patient-profile/medical-history-card"
import { FunctionalAssessmentCard } from "@/components/patient-profile/functional-assessment-card"
import { PsychologicalAssessmentCard } from "@/components/patient-profile/psychological-assessment-card"
import { RiskFlagsCard } from "@/components/patient-profile/risk-flags-card"
import { CarePreferencesCard } from "@/components/patient-profile/care-preferences-card"

export default function PatientProfilePage() {
  const [selectedPatientId, setSelectedPatientId] = useState(mockPatients[0]?.id || "")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">病人画像</h1>
        <p className="text-muted-foreground">全面了解患者人口统计学信息、家庭支持、生活习惯及既往病史</p>
      </div>

      <PatientSelector selectedPatientId={selectedPatientId} onSelectPatient={setSelectedPatientId} />

      {selectedPatientId && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* 左侧列 - 基础信息和人口统计学 */}
          <div className="space-y-6">
            <PatientBasicInfo patientId={selectedPatientId} />
            <DemographicInfo patientId={selectedPatientId} />
            <RiskFlagsCard patientId={selectedPatientId} />
          </div>

          {/* 中间列 - 家庭支持和生活习惯 */}
          <div className="space-y-6">
            <FamilySupportCard patientId={selectedPatientId} />
            <LifestyleHistory patientId={selectedPatientId} />
            <CarePreferencesCard patientId={selectedPatientId} />
          </div>

          {/* 右侧列 - 医疗史和评估 */}
          <div className="space-y-6">
            <MedicalHistoryCard patientId={selectedPatientId} />
            <FunctionalAssessmentCard patientId={selectedPatientId} />
            <PsychologicalAssessmentCard patientId={selectedPatientId} />
          </div>
        </div>
      )}
    </div>
  )
}
