// 模拟数据生成器
import type {
  Patient,
  NurseStaff,
  AdverseEvent,
  DiseaseCareMap,
  WardStatistics,
  KnowledgeGapAnalysis,
  TimeSlotRisk,
  NursePatientMatch,
  WardHeatmapData,
  PatientProfile,
} from "./types"

// 模拟患者数据
export const mockPatients: Patient[] = [
  {
    id: "P001",
    name: "张三",
    age: 65,
    gender: "male",
    bedNumber: "A101",
    bedLocation: { zone: "A区", distance: 5 },
    admissionDate: new Date("2025-01-15"),
    diseaseType: "coronary_heart_disease",
    severity: "critical",
    nrsAssessment: {
      level: "NRS3",
      score: 8,
      assessmentDate: new Date(),
      bradenScore: 14,
      morseScore: 65,
      assessedBy: "N001",
    },
    status: "in_treatment",
    carePoints: ["监测心电图", "控制血压", "避免情绪激动", "低盐饮食"],
    riskFactors: ["心律失常风险", "心肌梗死风险"],
    assignedNurseId: "N001",
    createdAt: new Date("2025-01-15"),
    updatedAt: new Date(),
  },
  {
    id: "P002",
    name: "李四",
    age: 58,
    gender: "female",
    bedNumber: "A102",
    bedLocation: { zone: "A区", distance: 8 },
    admissionDate: new Date("2025-01-18"),
    diseaseType: "hypertension",
    severity: "moderate",
    nrsAssessment: {
      level: "NRS2",
      score: 5,
      assessmentDate: new Date(),
      bradenScore: 18,
      morseScore: 35,
      assessedBy: "N002",
    },
    status: "recovering",
    carePoints: ["定时测血压", "按时服药", "限制钠摄入"],
    riskFactors: ["血压波动"],
    assignedNurseId: "N002",
    createdAt: new Date("2025-01-18"),
    updatedAt: new Date(),
  },
  {
    id: "P003",
    name: "王五",
    age: 72,
    gender: "male",
    bedNumber: "B201",
    bedLocation: { zone: "B区", distance: 15 },
    admissionDate: new Date("2025-01-20"),
    diseaseType: "heart_failure",
    severity: "severe",
    nrsAssessment: {
      level: "NRS3",
      score: 9,
      assessmentDate: new Date(),
      bradenScore: 12,
      morseScore: 70,
      assessedBy: "N001",
    },
    status: "in_treatment",
    carePoints: ["监测尿量", "控制液体摄入", "监测呼吸困难", "限制活动"],
    riskFactors: ["急性肺水肿", "肾功能恶化"],
    assignedNurseId: "N001",
    createdAt: new Date("2025-01-20"),
    updatedAt: new Date(),
  },
  {
    id: "P004",
    name: "赵六",
    age: 54,
    gender: "male",
    bedNumber: "A103",
    bedLocation: { zone: "A区", distance: 6 },
    admissionDate: new Date("2025-01-22"),
    diseaseType: "diabetes",
    severity: "moderate",
    nrsAssessment: {
      level: "NRS2",
      score: 4,
      assessmentDate: new Date(),
      bradenScore: 19,
      morseScore: 25,
      assessedBy: "N002",
    },
    status: "in_treatment",
    carePoints: ["监测血糖", "胰岛素注射", "足部护理", "饮食管理"],
    riskFactors: ["低血糖风险", "糖尿病足风险"],
    assignedNurseId: "N002",
    createdAt: new Date("2025-01-22"),
    updatedAt: new Date(),
  },
  {
    id: "P005",
    name: "孙七",
    age: 68,
    gender: "female",
    bedNumber: "B203",
    bedLocation: { zone: "B区", distance: 18 },
    admissionDate: new Date("2025-01-23"),
    diseaseType: "arrhythmia",
    severity: "severe",
    nrsAssessment: {
      level: "NRS3",
      score: 7,
      assessmentDate: new Date(),
      bradenScore: 16,
      morseScore: 55,
      assessedBy: "N003",
    },
    status: "in_treatment",
    carePoints: ["持续心电监护", "监测心律", "避免剧烈活动"],
    riskFactors: ["室性心律失常", "晕厥风险"],
    assignedNurseId: "N003",
    createdAt: new Date("2025-01-23"),
    updatedAt: new Date(),
  },
]

// 模拟护理人员数据
export const mockNurseStaff: NurseStaff[] = [
  {
    id: "N001",
    name: "刘护士",
    level: "N3",
    yearsOfExperience: 8,
    specialties: ["coronary_heart_disease", "heart_failure"],
    currentPatients: ["P001", "P003"],
    shiftSchedule: "day",
    knowledgeGaps: [],
    trainingHistory: [{ id: "T001", topic: "急救护理", completedAt: new Date("2024-06-15"), score: 95 }],
    createdAt: new Date("2020-01-01"),
  },
  {
    id: "N002",
    name: "陈护士",
    level: "N1",
    yearsOfExperience: 2,
    specialties: ["hypertension"],
    currentPatients: ["P002", "P004"],
    shiftSchedule: "day",
    knowledgeGaps: ["冠心病急救处理", "复杂心电图识别"],
    trainingHistory: [{ id: "T002", topic: "基础护理", completedAt: new Date("2024-03-10"), score: 88 }],
    createdAt: new Date("2023-01-15"),
  },
  {
    id: "N003",
    name: "赵护士",
    level: "N4",
    yearsOfExperience: 15,
    specialties: ["coronary_heart_disease", "hypertension", "heart_failure", "arrhythmia"],
    currentPatients: ["P005"],
    shiftSchedule: "day",
    knowledgeGaps: [],
    trainingHistory: [{ id: "T003", topic: "高级生命支持", completedAt: new Date("2024-09-20"), score: 98 }],
    createdAt: new Date("2010-03-01"),
  },
]

// 模拟不良事件数据
export const mockAdverseEvents: AdverseEvent[] = [
  {
    id: "E001",
    eventType: "medication_error",
    severity: "moderate",
    occurredAt: new Date("2024-11-15T14:30:00"),
    patientId: "P001",
    relatedNurseId: "N002",
    diseaseType: "coronary_heart_disease",
    description: "硝酸甘油剂量给药错误，给予双倍剂量",
    rootCause: "护士对冠心病常用药物剂量不熟悉，未仔细核对医嘱",
    preventiveMeasures: "加强用药培训，建立双人核对制度",
    lessonsLearned: "初级护士需要资深护士监督用药",
    resolved: true,
  },
  {
    id: "E002",
    eventType: "fall",
    severity: "minor",
    occurredAt: new Date("2024-12-03T08:15:00"),
    patientId: "P003",
    diseaseType: "heart_failure",
    description: "患者夜间如厕时跌倒",
    rootCause: "未评估患者跌倒风险，床旁无护栏",
    preventiveMeasures: "完善跌倒风险评估，高风险患者加装护栏和呼叫器",
    lessonsLearned: "心衰患者体弱需特别关注跌倒风险",
    resolved: true,
  },
]

// 模拟病种照护图谱
export const mockDiseaseCareMap: DiseaseCareMap = {
  diseaseType: "coronary_heart_disease",
  careName: "冠心病照护图谱",
  description: "冠状动脉粥样硬化性心脏病的全面照护指南",
  carePoints: [
    {
      id: "CP001",
      category: "observation",
      priority: "high",
      description: "持续心电监护及生命体征监测",
      checkpoints: ["每小时记录心率、血压、呼吸", "监测ST段变化", "观察心律失常", "记录胸痛发作情况"],
      commonMissedSteps: ["忘记记录胸痛持续时间", "未及时报告ST段抬高"],
    },
    {
      id: "CP002",
      category: "medication",
      priority: "high",
      description: "抗凝、抗血小板药物管理",
      checkpoints: ["准确给药时间", "观察出血倾向", "监测凝血功能", "评估药物副作用"],
      commonMissedSteps: ["未检查牙龈出血", "忘记询问黑便情况"],
    },
    {
      id: "CP003",
      category: "procedure",
      priority: "medium",
      description: "活动与休息管理",
      checkpoints: ["评估活动耐力", "指导床上活动", "监测活动后反应", "逐步增加活动量"],
      commonMissedSteps: ["活动前未测生命体征", "未评估胸痛发作"],
    },
  ],
  riskPoints: [
    {
      id: "RP001",
      riskType: "急性心肌梗死",
      description: "冠状动脉完全闭塞导致心肌坏死",
      earlyWarningSignals: ["持续性胸痛超过15分钟", "大汗淋漓", "濒死感", "心电图ST段明显抬高"],
      preventionMethods: ["严格卧床休息", "避免情绪激动", "保持大便通畅", "及时应用硝酸甘油"],
      emergencyProtocol: "立即通知医生，准备急救药物和除颤仪，吸氧，建立静脉通道",
      relatedAdverseEvents: ["E001"],
    },
  ],
  commonMistakes: [
    "未及时识别心绞痛与心肌梗死的区别",
    "硝酸甘油使用方法不当",
    "忽视心理护理的重要性",
    "活动指导不规范",
  ],
  requiredSkills: ["心电图基础识别", "急救药物使用", "心肺复苏技能", "心理护理沟通"],
  monitoringFrequency: "生命体征每小时一次，心电监护持续进行",
}

// 模拟病房统计数据
export const mockWardStatistics: WardStatistics = {
  date: new Date(),
  totalPatients: 28,
  patientsByDisease: {
    coronary_heart_disease: 12,
    hypertension: 8,
    diabetes: 3,
    heart_failure: 4,
    arrhythmia: 1,
    other: 0,
  },
  patientsBySeverity: {
    critical: 3,
    severe: 8,
    moderate: 12,
    mild: 5,
  },
  nursesByLevel: {
    N0: 2,
    N1: 5,
    N2: 8,
    N3: 4,
    N4: 1,
  },
  averagePatientsPerNurse: 1.4,
  highRiskPatientCount: 11,
  adverseEventCount: 2,
}

// 模拟知识缺口分析
export const mockKnowledgeGaps: KnowledgeGapAnalysis[] = [
  {
    nurseLevel: "N1",
    commonGaps: ["心电图ST段识别不准确", "冠心病急救药物剂量记忆不清", "心衰患者液体管理概念模糊"],
    affectedCareAreas: ["紧急情况处理", "用药安全", "病情观察"],
    recommendedTraining: ["心电图培训", "急救药物使用", "心衰照护专项培训"],
    priorityLevel: "urgent",
  },
  {
    nurseLevel: "N2",
    commonGaps: ["复杂心律失常识别", "多重用药患者的药物相互作用"],
    affectedCareAreas: ["高级监护", "用药管理"],
    recommendedTraining: ["高级心电图课程", "临床药理学"],
    priorityLevel: "high",
  },
]

// 模拟时段风险数据
export const mockTimeSlotRisks: TimeSlotRisk[] = [
  {
    timeSlot: "02:00-06:00",
    riskLevel: "high",
    commonEvents: ["fall", "medication_error"],
    eventCount: 12,
    riskFactors: ["夜班人力薄弱", "患者睡眠后如厕", "照明不足", "护士疲劳"],
    recommendations: ["增加巡视频率", "确保夜灯开启", "高风险患者加装床栏", "配备呼叫器"],
  },
  {
    timeSlot: "08:00-10:00",
    riskLevel: "high",
    commonEvents: ["medication_error", "communication_error"],
    eventCount: 8,
    riskFactors: ["晨间给药集中", "治疗任务繁重", "交班时段", "医生查房干扰"],
    recommendations: ["实施双人核对制度", "优化给药流程", "减少交班期间新任务"],
  },
  {
    timeSlot: "10:00-12:00",
    riskLevel: "high",
    commonEvents: ["tube_displacement", "medication_error"],
    eventCount: 10,
    riskFactors: ["输液高峰时段", "患者活动增加", "护士工作负荷高"],
    recommendations: ["加强巡视", "固定输液管路", "合理安排人力"],
  },
  {
    timeSlot: "18:00-20:00",
    riskLevel: "medium",
    commonEvents: ["fall", "communication_error"],
    eventCount: 5,
    riskFactors: ["晚班交接", "探视时段", "晚餐后活动"],
    recommendations: ["做好交接班记录", "提醒家属陪护", "评估患者活动能力"],
  },
]

// 模拟护士-患者匹配分析数据
export const mockNursePatientMatches: NursePatientMatch[] = [
  {
    nurseId: "N001",
    nurseName: "刘护士",
    nurseLevel: "N3",
    patients: [
      {
        patientId: "P001",
        patientName: "张三",
        nrsLevel: "NRS3",
        matchScore: 85,
        matchStatus: "optimal",
      },
      {
        patientId: "P003",
        patientName: "王五",
        nrsLevel: "NRS3",
        matchScore: 80,
        matchStatus: "optimal",
      },
    ],
    workloadScore: 75,
    overallMatchStatus: "balanced",
  },
  {
    nurseId: "N002",
    nurseName: "陈护士",
    nurseLevel: "N1",
    patients: [
      {
        patientId: "P002",
        patientName: "李四",
        nrsLevel: "NRS2",
        matchScore: 70,
        matchStatus: "acceptable",
      },
      {
        patientId: "P004",
        patientName: "赵六",
        nrsLevel: "NRS2",
        matchScore: 65,
        matchStatus: "acceptable",
      },
    ],
    workloadScore: 60,
    overallMatchStatus: "balanced",
  },
  {
    nurseId: "N003",
    nurseName: "赵护士",
    nurseLevel: "N4",
    patients: [
      {
        patientId: "P005",
        patientName: "孙七",
        nrsLevel: "NRS3",
        matchScore: 95,
        matchStatus: "optimal",
      },
    ],
    workloadScore: 45,
    overallMatchStatus: "balanced",
  },
]

// 模拟病房热力图数据
export const mockWardHeatmap: WardHeatmapData[] = [
  {
    bedNumber: "A101",
    zone: "A区",
    riskScore: 85,
    patientCount: 1,
    highRiskPatientCount: 1,
    recentEventCount: 0,
    distanceFromNurseStation: 5,
  },
  {
    bedNumber: "A102",
    zone: "A区",
    riskScore: 45,
    patientCount: 1,
    highRiskPatientCount: 0,
    recentEventCount: 0,
    distanceFromNurseStation: 8,
  },
  {
    bedNumber: "A103",
    zone: "A区",
    riskScore: 50,
    patientCount: 1,
    highRiskPatientCount: 0,
    recentEventCount: 0,
    distanceFromNurseStation: 6,
  },
  {
    bedNumber: "B201",
    zone: "B区",
    riskScore: 90,
    patientCount: 1,
    highRiskPatientCount: 1,
    recentEventCount: 1,
    distanceFromNurseStation: 15,
  },
  {
    bedNumber: "B203",
    zone: "B区",
    riskScore: 80,
    patientCount: 1,
    highRiskPatientCount: 1,
    recentEventCount: 0,
    distanceFromNurseStation: 18,
  },
]

// 模拟病人画像数据
export const mockPatientProfiles: PatientProfile[] = [
  {
    patientId: "P001",
    idNumber: "310101196001150011",
    nationality: "汉族",
    nativePlace: "上海市",
    currentAddress: "上海市浦东新区张江镇科苑路100号",
    permanentAddress: "上海市浦东新区张江镇科苑路100号",
    phone: "138****1234",
    emergencyContact: "张太太 138****5678",

    education: "senior_high",
    maritalStatus: "married",
    occupation: "退休工人",
    occupationStatus: "retired",
    workUnit: "原上海汽车厂",
    insuranceType: "urban_employee",
    insuranceNumber: "31010119600115****",
    livingStatus: "with_spouse",
    religion: undefined,

    smokingHistory: {
      status: "former",
      yearsOfSmoking: 35,
      cigarettesPerDay: 20,
      quitDate: new Date("2020-03-15"),
      packYears: 35,
    },
    drinkingHistory: {
      status: "occasional",
      alcoholType: ["白酒"],
      frequencyPerWeek: 2,
      amountPerTime: "2两",
    },
    lifestyleHabits: {
      exerciseFrequency: "occasional",
      exerciseType: ["散步", "太极"],
      dietType: "low_salt",
      dietRestrictions: ["高脂食物", "辛辣食物"],
      sleepQuality: "fair",
      sleepHoursPerDay: 6,
      stressLevel: "moderate",
    },

    familySupport: {
      primaryCaregiver: {
        relationship: "配偶",
        name: "张太太",
        phone: "138****5678",
        canProvideFullTimeCare: true,
        healthStatus: "moderate",
      },
      secondaryContacts: [
        { relationship: "儿子", name: "张小明", phone: "139****9012" },
        { relationship: "女儿", name: "张小红", phone: "137****3456" },
      ],
      familyMemberCount: 4,
      supportLevel: "strong",
      economicStatus: "comfortable",
      hasNursingExperience: false,
      emotionalSupport: "good",
    },

    allergyHistory: {
      hasDrugAllergy: true,
      drugAllergies: [{ drugName: "青霉素", reaction: "皮疹、呼吸困难", severity: "severe" }],
      hasFoodAllergy: false,
      foodAllergies: [],
      hasOtherAllergy: false,
      otherAllergies: [],
    },

    medicalHistory: {
      chronicDiseases: [
        { disease: "冠心病", diagnosisYear: 2018, currentStatus: "controlled", treatment: "药物治疗" },
        { disease: "高血压", diagnosisYear: 2010, currentStatus: "controlled", treatment: "药物控制" },
        { disease: "高脂血症", diagnosisYear: 2015, currentStatus: "controlled", treatment: "他汀类药物" },
      ],
      surgicalHistory: [
        { procedure: "冠状动脉支架植入术", year: 2020, hospital: "上海胸科医院" },
        { procedure: "阑尾切除术", year: 1995, hospital: "浦东人民医院" },
      ],
      familyHistory: [
        { disease: "冠心病", relationship: "父亲" },
        { disease: "高血压", relationship: "母亲" },
        { disease: "糖尿病", relationship: "兄长" },
      ],
      hospitalizationHistory: [
        { reason: "急性心肌梗死", hospital: "上海胸科医院", year: 2020, duration: 14 },
        { reason: "心绞痛", hospital: "浦东人民医院", year: 2023, duration: 7 },
      ],
    },

    medicationHistory: {
      currentMedications: [
        {
          name: "阿司匹林",
          dosage: "100mg",
          frequency: "每日一次",
          purpose: "抗血小板",
          startDate: new Date("2020-04-01"),
          prescribedBy: "王医生",
        },
        {
          name: "氯吡格雷",
          dosage: "75mg",
          frequency: "每日一次",
          purpose: "抗血小板",
          startDate: new Date("2020-04-01"),
          prescribedBy: "王医生",
        },
        {
          name: "阿托伐他汀",
          dosage: "20mg",
          frequency: "每晚一次",
          purpose: "调脂",
          startDate: new Date("2020-04-01"),
          prescribedBy: "王医生",
        },
        {
          name: "美托洛尔",
          dosage: "25mg",
          frequency: "每日两次",
          purpose: "控制心率",
          startDate: new Date("2020-04-01"),
          prescribedBy: "王医生",
        },
      ],
      previousMedications: [{ name: "硝苯地平", reason: "换用其他降压药", duration: "2年" }],
      selfMedicationHabits: false,
      herbMedicineUse: true,
      supplementUse: ["鱼油", "辅酶Q10"],
    },

    functionalAssessment: {
      adlScore: 85,
      adlLevel: "mild_dependent",
      mobilityStatus: "independent",
      cognitiveStatus: "normal",
      communicationAbility: "normal",
      visionStatus: "mild_impairment",
      hearingStatus: "mild_impairment",
    },

    psychologicalAssessment: {
      anxietyLevel: "mild",
      depressionLevel: "none",
      copingStyle: "positive",
      diseaseAcceptance: "full",
      complianceLevel: "good",
      specialConcerns: ["担心再次发作", "经济压力"],
    },

    specialFlags: {
      isHighRisk: true,
      needsInterpreter: false,
      hasAdvanceDirective: false,
      isDNR: false,
      hasInfectiousDisease: false,
      isVIP: false,
      hasLegalGuardian: false,
    },

    carePreferences: {
      preferredCommunicationStyle: "直接、清晰",
      culturalConsiderations: undefined,
      dietaryPreferences: ["清淡", "少油少盐"],
      visitingPreferences: "下午2-4点",
    },

    createdAt: new Date("2025-01-15"),
    updatedAt: new Date(),
  },
  {
    patientId: "P002",
    idNumber: "310104196705180022",
    nationality: "汉族",
    nativePlace: "江苏省南京市",
    currentAddress: "上海市徐汇区漕河泾开发区宜山路500号",
    permanentAddress: "上海市徐汇区漕河泾开发区宜山路500号",
    phone: "139****2345",
    emergencyContact: "李先生 137****6789",

    education: "bachelor",
    maritalStatus: "married",
    occupation: "会计师",
    occupationStatus: "employed",
    workUnit: "某科技公司",
    insuranceType: "urban_employee",
    insuranceNumber: "31010419670518****",
    livingStatus: "with_spouse",
    religion: undefined,

    smokingHistory: {
      status: "never",
    },
    drinkingHistory: {
      status: "never",
    },
    lifestyleHabits: {
      exerciseFrequency: "regular",
      exerciseType: ["瑜伽", "游泳"],
      dietType: "regular",
      dietRestrictions: [],
      sleepQuality: "good",
      sleepHoursPerDay: 7,
      stressLevel: "high",
    },

    familySupport: {
      primaryCaregiver: {
        relationship: "配偶",
        name: "李先生",
        phone: "137****6789",
        canProvideFullTimeCare: false,
        healthStatus: "healthy",
      },
      secondaryContacts: [{ relationship: "女儿", name: "李小美", phone: "158****1234" }],
      familyMemberCount: 3,
      supportLevel: "moderate",
      economicStatus: "comfortable",
      hasNursingExperience: false,
      emotionalSupport: "excellent",
    },

    allergyHistory: {
      hasDrugAllergy: false,
      drugAllergies: [],
      hasFoodAllergy: true,
      foodAllergies: ["海鲜"],
      hasOtherAllergy: false,
      otherAllergies: [],
    },

    medicalHistory: {
      chronicDiseases: [{ disease: "高血压", diagnosisYear: 2015, currentStatus: "controlled", treatment: "药物治疗" }],
      surgicalHistory: [],
      familyHistory: [{ disease: "高血压", relationship: "父亲" }],
      hospitalizationHistory: [],
    },

    medicationHistory: {
      currentMedications: [
        {
          name: "氨氯地平",
          dosage: "5mg",
          frequency: "每日一次",
          purpose: "降压",
          startDate: new Date("2015-06-01"),
          prescribedBy: "张医生",
        },
      ],
      previousMedications: [],
      selfMedicationHabits: false,
      herbMedicineUse: false,
      supplementUse: ["维生素D"],
    },

    functionalAssessment: {
      adlScore: 100,
      adlLevel: "independent",
      mobilityStatus: "independent",
      cognitiveStatus: "normal",
      communicationAbility: "normal",
      visionStatus: "normal",
      hearingStatus: "normal",
    },

    psychologicalAssessment: {
      anxietyLevel: "mild",
      depressionLevel: "none",
      copingStyle: "positive",
      diseaseAcceptance: "full",
      complianceLevel: "excellent",
      specialConcerns: ["工作压力"],
    },

    specialFlags: {
      isHighRisk: false,
      needsInterpreter: false,
      hasAdvanceDirective: false,
      isDNR: false,
      hasInfectiousDisease: false,
      isVIP: false,
      hasLegalGuardian: false,
    },

    carePreferences: {
      preferredCommunicationStyle: "详细解释",
      culturalConsiderations: undefined,
      dietaryPreferences: ["低盐"],
      visitingPreferences: "周末",
    },

    createdAt: new Date("2025-01-18"),
    updatedAt: new Date(),
  },
  {
    patientId: "P003",
    idNumber: "320102195301200033",
    nationality: "汉族",
    nativePlace: "江苏省南京市",
    currentAddress: "上海市闵行区古美路1500号",
    permanentAddress: "上海市闵行区古美路1500号",
    phone: "136****3456",
    emergencyContact: "王小华 135****7890",

    education: "junior_high",
    maritalStatus: "widowed",
    occupation: "退休教师",
    occupationStatus: "retired",
    workUnit: "原闵行区第一小学",
    insuranceType: "urban_employee",
    insuranceNumber: "32010219530120****",
    livingStatus: "alone",
    religion: "佛教",

    smokingHistory: {
      status: "former",
      yearsOfSmoking: 40,
      cigarettesPerDay: 30,
      quitDate: new Date("2018-01-01"),
      packYears: 60,
    },
    drinkingHistory: {
      status: "former",
      alcoholType: ["白酒", "啤酒"],
      frequencyPerWeek: 7,
      amountPerTime: "半斤",
      quitDate: new Date("2020-06-01"),
    },
    lifestyleHabits: {
      exerciseFrequency: "never",
      exerciseType: [],
      dietType: "regular",
      dietRestrictions: [],
      sleepQuality: "poor",
      sleepHoursPerDay: 5,
      stressLevel: "moderate",
    },

    familySupport: {
      primaryCaregiver: {
        relationship: "儿子",
        name: "王小华",
        phone: "135****7890",
        canProvideFullTimeCare: false,
        healthStatus: "healthy",
      },
      secondaryContacts: [{ relationship: "儿媳", name: "张丽", phone: "136****2345" }],
      familyMemberCount: 3,
      supportLevel: "weak",
      economicStatus: "average",
      hasNursingExperience: false,
      emotionalSupport: "fair",
    },

    allergyHistory: {
      hasDrugAllergy: true,
      drugAllergies: [{ drugName: "磺胺类", reaction: "皮疹", severity: "moderate" }],
      hasFoodAllergy: false,
      foodAllergies: [],
      hasOtherAllergy: true,
      otherAllergies: ["花粉"],
    },

    medicalHistory: {
      chronicDiseases: [
        { disease: "心力衰竭", diagnosisYear: 2022, currentStatus: "uncontrolled", treatment: "药物治疗" },
        { disease: "冠心病", diagnosisYear: 2015, currentStatus: "controlled", treatment: "支架术后" },
        { disease: "糖尿病", diagnosisYear: 2010, currentStatus: "controlled", treatment: "胰岛素" },
        { disease: "慢性肾病", diagnosisYear: 2020, currentStatus: "uncontrolled", treatment: "保守治疗" },
      ],
      surgicalHistory: [
        { procedure: "冠状动脉搭桥术", year: 2015, hospital: "上海中山医院", complications: "术后房颤" },
      ],
      familyHistory: [
        { disease: "心脏病", relationship: "父亲" },
        { disease: "糖尿病", relationship: "母亲" },
      ],
      hospitalizationHistory: [
        { reason: "心力衰竭急性发作", hospital: "上海中山医院", year: 2024, duration: 21 },
        { reason: "肺部感染", hospital: "闵行区中心医院", year: 2023, duration: 14 },
      ],
    },

    medicationHistory: {
      currentMedications: [
        {
          name: "呋塞米",
          dosage: "40mg",
          frequency: "每日两次",
          purpose: "利尿",
          startDate: new Date("2022-01-01"),
          prescribedBy: "李医生",
        },
        {
          name: "螺内酯",
          dosage: "20mg",
          frequency: "每日一次",
          purpose: "保钾利尿",
          startDate: new Date("2022-01-01"),
          prescribedBy: "李医生",
        },
        {
          name: "地高辛",
          dosage: "0.125mg",
          frequency: "每日一次",
          purpose: "强心",
          startDate: new Date("2022-01-01"),
          prescribedBy: "李医生",
        },
        {
          name: "胰岛素",
          dosage: "根据血糖调整",
          frequency: "每日三次",
          purpose: "控糖",
          startDate: new Date("2015-01-01"),
          prescribedBy: "张医生",
        },
      ],
      previousMedications: [{ name: "二甲双胍", reason: "肾功能下降停用", duration: "5年" }],
      selfMedicationHabits: true,
      herbMedicineUse: true,
      supplementUse: ["丹参滴丸"],
    },

    functionalAssessment: {
      adlScore: 55,
      adlLevel: "moderate_dependent",
      mobilityStatus: "walker",
      cognitiveStatus: "mild_impairment",
      communicationAbility: "normal",
      visionStatus: "moderate_impairment",
      hearingStatus: "moderate_impairment",
    },

    psychologicalAssessment: {
      anxietyLevel: "moderate",
      depressionLevel: "mild",
      copingStyle: "neutral",
      diseaseAcceptance: "partial",
      complianceLevel: "fair",
      specialConcerns: ["独居无人照顾", "经济负担", "害怕死亡"],
    },

    specialFlags: {
      isHighRisk: true,
      needsInterpreter: false,
      hasAdvanceDirective: true,
      isDNR: false,
      hasInfectiousDisease: false,
      isVIP: false,
      hasLegalGuardian: false,
    },

    carePreferences: {
      preferredCommunicationStyle: "耐心、慢速",
      culturalConsiderations: "佛教信仰，避免杀生话题",
      dietaryPreferences: ["素食为主", "低盐低脂"],
      visitingPreferences: "上午10点后",
    },

    createdAt: new Date("2025-01-20"),
    updatedAt: new Date(),
  },
]

// 获取病人画像的函数
export function getPatientProfile(patientId: string): PatientProfile | undefined {
  return mockPatientProfiles.find((p) => p.patientId === patientId)
}

// 根据风险因素筛选病人的函数
export function getHighRiskPatientProfiles(): PatientProfile[] {
  return mockPatientProfiles.filter((p) => p.specialFlags.isHighRisk)
}

// 根据家庭支持程度筛选的函数
export function getWeakFamilySupportPatients(): PatientProfile[] {
  return mockPatientProfiles.filter(
    (p) => p.familySupport.supportLevel === "weak" || p.familySupport.supportLevel === "none",
  )
}

// 生成月度患者分布数据
export function generateMonthlyPatientData() {
  const months = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]
  return months.map((month) => ({
    month,
    冠心病: Math.floor(Math.random() * 20) + 10,
    高血压: Math.floor(Math.random() * 15) + 8,
    心力衰竭: Math.floor(Math.random() * 10) + 3,
    糖尿病: Math.floor(Math.random() * 8) + 2,
  }))
}

// 生成不良事件趋势数据
export function generateAdverseEventTrend() {
  const months = ["1月", "2月", "3月", "4月", "5月", "6月"]
  return months.map((month) => ({
    month,
    用药错误: Math.floor(Math.random() * 3),
    跌倒: Math.floor(Math.random() * 2),
    压疮: Math.floor(Math.random() * 2),
    其他: Math.floor(Math.random() * 2),
  }))
}
