// 核心类型定义

// 病种类型
export type DiseaseType =
  | "coronary_heart_disease" // 冠心病
  | "hypertension" // 高血压
  | "diabetes" // 糖尿病
  | "heart_failure" // 心力衰竭
  | "arrhythmia" // 心律失常
  | "other"

// 病情严重程度
export type SeverityLevel = "critical" | "severe" | "moderate" | "mild"

// 护理人员能力层级
export type NurseLevel =
  | "N0" // 新入职护士
  | "N1" // 初级护士
  | "N2" // 中级护士
  | "N3" // 高级护士
  | "N4" // 专家护士

// 患者状态
export type PatientStatus = "admitted" | "in_treatment" | "recovering" | "discharged"

// 不良事件类型
export type AdverseEventType =
  | "medication_error" // 用药错误
  | "fall" // 跌倒
  | "pressure_ulcer" // 压疮
  | "infection" // 感染
  | "tube_displacement" // 管道脱落
  | "communication_error" // 沟通错误
  | "other"

// 不良事件严重程度
export type EventSeverity = "fatal" | "serious" | "moderate" | "minor"

// NRS 评分系统和更详细的风险评估
export type NRSLevel = "NRS1" | "NRS2" | "NRS3" // NRS 风险等级

export interface NRSAssessment {
  level: NRSLevel
  score: number // 0-10分
  assessmentDate: Date
  bradenScore?: number // 压疮风险(Braden评分)
  morseScore?: number // 跌倒风险(Morse评分)
  assessedBy: string
}

// 学历类型
export type EducationLevel =
  | "illiterate" // 文盲
  | "primary" // 小学
  | "junior_high" // 初中
  | "senior_high" // 高中/中专
  | "college" // 大专
  | "bachelor" // 本科
  | "master" // 硕士
  | "doctor" // 博士

// 婚姻状态
export type MaritalStatus = "unmarried" | "married" | "divorced" | "widowed"

// 医保类型
export type InsuranceType =
  | "urban_employee" // 城镇职工医保
  | "urban_resident" // 城镇居民医保
  | "new_rural" // 新农合
  | "commercial" // 商业保险
  | "self_pay" // 自费
  | "mixed" // 混合

// 居住状态
export type LivingStatus =
  | "alone" // 独居
  | "with_spouse" // 与配偶同住
  | "with_children" // 与子女同住
  | "with_family" // 与大家庭同住
  | "nursing_home" // 养老院

// 职业状态
export type OccupationStatus =
  | "employed" // 在职
  | "retired" // 退休
  | "unemployed" // 无业
  | "farmer" // 农民
  | "self_employed" // 自由职业

// 吸烟史
export interface SmokingHistory {
  status: "never" | "former" | "current" // 从不/戒烟/目前吸烟
  yearsOfSmoking?: number // 吸烟年限
  cigarettesPerDay?: number // 每日吸烟量
  quitDate?: Date // 戒烟日期
  packYears?: number // 包年数 = 每日吸烟包数 × 吸烟年数
}

// 饮酒史
export interface DrinkingHistory {
  status: "never" | "occasional" | "regular" | "heavy" | "former" // 从不/偶尔/规律/重度/戒酒
  alcoholType?: string[] // 酒类型
  frequencyPerWeek?: number // 每周频次
  amountPerTime?: string // 每次饮用量
  quitDate?: Date // 戒酒日期
}

// 家庭支持系统
export interface FamilySupport {
  primaryCaregiver: {
    relationship: string // 与患者关系
    name: string
    phone: string
    canProvideFullTimeCare: boolean // 是否能全职照护
    healthStatus: "healthy" | "moderate" | "poor" // 照护者健康状态
  }
  secondaryContacts: {
    relationship: string
    name: string
    phone: string
  }[]
  familyMemberCount: number // 家庭成员数量
  supportLevel: "strong" | "moderate" | "weak" | "none" // 家庭支持程度
  economicStatus: "wealthy" | "comfortable" | "average" | "difficult" | "poor" // 经济状况
  hasNursingExperience: boolean // 家属是否有护理经验
  emotionalSupport: "excellent" | "good" | "fair" | "poor" // 情感支持程度
}

// 过敏史
export interface AllergyHistory {
  hasDrugAllergy: boolean
  drugAllergies: {
    drugName: string
    reaction: string
    severity: "mild" | "moderate" | "severe"
  }[]
  hasFoodAllergy: boolean
  foodAllergies: string[]
  hasOtherAllergy: boolean
  otherAllergies: string[]
}

// 既往病史
export interface MedicalHistory {
  chronicDiseases: {
    disease: string
    diagnosisYear: number
    currentStatus: "controlled" | "uncontrolled" | "cured"
    treatment: string
  }[]
  surgicalHistory: {
    procedure: string
    year: number
    hospital: string
    complications?: string
  }[]
  familyHistory: {
    disease: string
    relationship: string // 亲属关系
  }[]
  hospitalizationHistory: {
    reason: string
    hospital: string
    year: number
    duration: number // 住院天数
  }[]
}

// 生活习惯
export interface LifestyleHabits {
  exerciseFrequency: "never" | "occasional" | "regular" | "daily" // 运动频率
  exerciseType?: string[] // 运动类型
  dietType: "regular" | "vegetarian" | "low_salt" | "low_fat" | "diabetic" | "other" // 饮食类型
  dietRestrictions?: string[] // 饮食限制
  sleepQuality: "good" | "fair" | "poor" | "insomnia" // 睡眠质量
  sleepHoursPerDay: number // 每日睡眠时间
  stressLevel: "low" | "moderate" | "high" | "severe" // 压力水平
}

// 功能评估
export interface FunctionalAssessment {
  adlScore: number // 日常生活活动能力评分 (0-100)
  adlLevel: "independent" | "mild_dependent" | "moderate_dependent" | "severe_dependent" | "total_dependent"
  mobilityStatus: "independent" | "cane" | "walker" | "wheelchair" | "bedridden" // 行动状态
  cognitiveStatus: "normal" | "mild_impairment" | "moderate_impairment" | "severe_impairment" // 认知状态
  communicationAbility: "normal" | "mild_difficulty" | "moderate_difficulty" | "severe_difficulty" // 沟通能力
  visionStatus: "normal" | "mild_impairment" | "moderate_impairment" | "severe_impairment" | "blind"
  hearingStatus: "normal" | "mild_impairment" | "moderate_impairment" | "severe_impairment" | "deaf"
}

// 心理评估
export interface PsychologicalAssessment {
  anxietyLevel: "none" | "mild" | "moderate" | "severe" // 焦虑程度
  depressionLevel: "none" | "mild" | "moderate" | "severe" // 抑郁程度
  copingStyle: "positive" | "neutral" | "negative" // 应对方式
  diseaseAcceptance: "full" | "partial" | "denial" // 疾病接受程度
  complianceLevel: "excellent" | "good" | "fair" | "poor" // 依从性
  specialConcerns?: string[] // 特殊顾虑
}

// 用药史
export interface MedicationHistory {
  currentMedications: {
    name: string
    dosage: string
    frequency: string
    purpose: string
    startDate: Date
    prescribedBy: string
  }[]
  previousMedications: {
    name: string
    reason: string // 停药原因
    duration: string
  }[]
  selfMedicationHabits: boolean // 是否有自行用药习惯
  herbMedicineUse: boolean // 是否使用中草药
  supplementUse: string[] // 保健品使用
}

// 完整病人画像
export interface PatientProfile {
  // 基础信息
  patientId: string
  idNumber: string // 身份证号
  nationality: string // 民族
  nativePlace: string // 籍贯
  currentAddress: string // 现住址
  permanentAddress: string // 户籍地址
  phone: string
  emergencyContact: string

  // 人口统计学信息
  education: EducationLevel
  maritalStatus: MaritalStatus
  occupation: string
  occupationStatus: OccupationStatus
  workUnit?: string // 工作单位
  insuranceType: InsuranceType
  insuranceNumber?: string
  livingStatus: LivingStatus
  religion?: string // 宗教信仰

  // 生活习惯史
  smokingHistory: SmokingHistory
  drinkingHistory: DrinkingHistory
  lifestyleHabits: LifestyleHabits

  // 家庭支持系统
  familySupport: FamilySupport

  // 医疗史
  allergyHistory: AllergyHistory
  medicalHistory: MedicalHistory
  medicationHistory: MedicationHistory

  // 评估信息
  functionalAssessment: FunctionalAssessment
  psychologicalAssessment: PsychologicalAssessment

  // 特殊标记
  specialFlags: {
    isHighRisk: boolean // 高风险患者
    needsInterpreter: boolean // 需要翻译
    hasAdvanceDirective: boolean // 有预先指示
    isDNR: boolean // 放弃抢救
    hasInfectiousDisease: boolean // 有传染病
    isVIP: boolean // VIP患者
    hasLegalGuardian: boolean // 有法定监护人
  }

  // 护理计划相关
  carePreferences: {
    preferredCommunicationStyle: string
    culturalConsiderations?: string
    dietaryPreferences?: string[]
    visitingPreferences?: string
  }

  createdAt: Date
  updatedAt: Date
}

// 患者信息
export interface Patient {
  id: string
  name: string
  age: number
  gender: "male" | "female"
  bedNumber: string
  bedLocation: { zone: string; distance: number } // 病区和距离护士站的距离
  admissionDate: Date
  diseaseType: DiseaseType
  severity: SeverityLevel
  nrsAssessment: NRSAssessment // NRS风险评估
  status: PatientStatus
  carePoints: string[]
  riskFactors: string[]
  assignedNurseId: string
  profile: PatientProfile // 病人画像
  createdAt: Date
  updatedAt: Date
}

// 护理人员信息
export interface NurseStaff {
  id: string
  name: string
  level: NurseLevel
  yearsOfExperience: number
  specialties: DiseaseType[] // 擅长病种
  currentPatients: string[] // 当前负责患者ID
  shiftSchedule: "day" | "night" | "evening"
  knowledgeGaps: string[] // 知识盲区
  trainingHistory: TrainingRecord[]
  createdAt: Date
}

// 培训记录
export interface TrainingRecord {
  id: string
  topic: string
  completedAt: Date
  score?: number
}

// 不良事件记录
export interface AdverseEvent {
  id: string
  eventType: AdverseEventType
  severity: EventSeverity
  occurredAt: Date
  patientId: string
  relatedNurseId?: string
  diseaseType: DiseaseType
  description: string
  rootCause: string // 根本原因
  preventiveMeasures: string // 预防措施
  lessonsLearned: string // 经验教训
  resolved: boolean
}

// 病种照护图谱
export interface DiseaseCareMap {
  diseaseType: DiseaseType
  careName: string
  description: string
  carePoints: CarePoint[] // 照护要点
  riskPoints: RiskPoint[] // 风险点
  commonMistakes: string[] // 常见错误
  requiredSkills: string[] // 必需技能
  monitoringFrequency: string // 监测频率
}

// 照护要点
export interface CarePoint {
  id: string
  category: "observation" | "medication" | "procedure" | "communication"
  priority: "high" | "medium" | "low"
  description: string
  checkpoints: string[]
  commonMissedSteps: string[] // 常被遗漏的步骤
}

// 风险点
export interface RiskPoint {
  id: string
  riskType: string
  description: string
  earlyWarningSignals: string[] // 早期预警信号
  preventionMethods: string[] // 预防方法
  emergencyProtocol: string // 应急处理
  relatedAdverseEvents: string[] // 相关不良事件ID
}

// 病房统计数据
export interface WardStatistics {
  date: Date
  totalPatients: number
  patientsByDisease: Record<DiseaseType, number>
  patientsBySeverity: Record<SeverityLevel, number>
  nursesByLevel: Record<NurseLevel, number>
  averagePatientsPerNurse: number
  highRiskPatientCount: number
  adverseEventCount: number
}

// 知识缺口分析
export interface KnowledgeGapAnalysis {
  nurseLevel: NurseLevel
  commonGaps: string[]
  affectedCareAreas: string[]
  recommendedTraining: string[]
  priorityLevel: "urgent" | "high" | "medium" | "low"
}

// 时段风险分析
export interface TimeSlotRisk {
  timeSlot: string // 如 "08:00-10:00"
  riskLevel: "high" | "medium" | "low"
  commonEvents: AdverseEventType[]
  eventCount: number
  riskFactors: string[]
  recommendations: string[]
}

// 护士-患者匹配度分析
export interface NursePatientMatch {
  nurseId: string
  nurseName: string
  nurseLevel: NurseLevel
  patients: {
    patientId: string
    patientName: string
    nrsLevel: NRSLevel
    matchScore: number // 0-100, 匹配度评分
    matchStatus: "optimal" | "acceptable" | "suboptimal" | "critical"
  }[]
  workloadScore: number // 工作负荷评分
  overallMatchStatus: "balanced" | "attention_needed" | "critical"
}

// 病房区域风险热力图数据
export interface WardHeatmapData {
  bedNumber: string
  zone: string
  riskScore: number // 0-100
  patientCount: number
  highRiskPatientCount: number
  recentEventCount: number
  distanceFromNurseStation: number
}
