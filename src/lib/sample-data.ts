export interface PatientInput {
  age: number;
  sex: number; // 1 = Male, 0 = Female
  cp: number; // 0-3: chest pain type
  trestbps: number; // resting blood pressure
  chol: number; // cholesterol
  fbs: number; // fasting blood sugar > 120 (1=true, 0=false)
  restecg: number; // 0-2: resting ECG results
  thalach: number; // max heart rate achieved
  exang: number; // exercise induced angina (1=yes, 0=no)
  oldpeak: number; // ST depression
  slope: number; // 0-2: slope of peak exercise ST segment
  ca: number; // number of major vessels (0-3)
  thal: number; // 1=normal, 2=fixed defect, 3=reversible defect
}

export interface FeatureContribution {
  name: string;
  value: number | string;
  impact: "positive" | "negative"; // positive = increases risk, negative = decreases risk
  magnitude: number; // 0-1
  explanation: string;
}

export interface PredictionResult {
  prediction: "high_risk" | "moderate_risk" | "low_risk";
  confidence: number;
  risk_score: number;
  features: FeatureContribution[];
  summary: string;
  recommendations: string[];
  source: "ml_model" | "cached";
}

export interface SamplePatient {
  id: string;
  label: string;
  description: string;
  input: PatientInput;
  result: PredictionResult;
}

export const FEATURE_LABELS: Record<keyof PatientInput, string> = {
  age: "Age",
  sex: "Sex",
  cp: "Chest Pain Type",
  trestbps: "Resting Blood Pressure",
  chol: "Cholesterol",
  fbs: "Fasting Blood Sugar > 120",
  restecg: "Resting ECG",
  thalach: "Max Heart Rate",
  exang: "Exercise Induced Angina",
  oldpeak: "ST Depression",
  slope: "ST Slope",
  ca: "Major Vessels (0-3)",
  thal: "Thalassemia",
};

export const CP_OPTIONS = [
  { value: 0, label: "Typical Angina" },
  { value: 1, label: "Atypical Angina" },
  { value: 2, label: "Non-anginal Pain" },
  { value: 3, label: "Asymptomatic" },
];

export const RESTECG_OPTIONS = [
  { value: 0, label: "Normal" },
  { value: 1, label: "ST-T Wave Abnormality" },
  { value: 2, label: "Left Ventricular Hypertrophy" },
];

export const SLOPE_OPTIONS = [
  { value: 0, label: "Upsloping" },
  { value: 1, label: "Flat" },
  { value: 2, label: "Downsloping" },
];

export const THAL_OPTIONS = [
  { value: 1, label: "Normal" },
  { value: 2, label: "Fixed Defect" },
  { value: 3, label: "Reversible Defect" },
];

export const samplePatients: SamplePatient[] = [
  {
    id: "high-risk-male-63",
    label: "High Risk - Male, 63",
    description: "High cholesterol, asymptomatic chest pain, low max HR, multiple vessel disease",
    input: {
      age: 63, sex: 1, cp: 3, trestbps: 145, chol: 310,
      fbs: 1, restecg: 0, thalach: 120, exang: 1,
      oldpeak: 3.5, slope: 2, ca: 3, thal: 3,
    },
    result: {
      prediction: "high_risk",
      confidence: 0.94,
      risk_score: 89,
      features: [
        { name: "Major Vessels", value: "3", impact: "positive", magnitude: 0.92, explanation: "Three blocked major vessels is a strong indicator of coronary artery disease" },
        { name: "ST Depression", value: 3.5, impact: "positive", magnitude: 0.85, explanation: "High ST depression (3.5) during exercise indicates significant cardiac ischemia" },
        { name: "Thalassemia", value: "Reversible Defect", impact: "positive", magnitude: 0.78, explanation: "Reversible defect in thallium stress test suggests reduced blood flow under stress" },
        { name: "Max Heart Rate", value: 120, impact: "positive", magnitude: 0.65, explanation: "Low max heart rate (120 bpm) for age 63 suggests reduced cardiac capacity" },
        { name: "Cholesterol", value: 310, impact: "positive", magnitude: 0.58, explanation: "Elevated cholesterol (310 mg/dl) increases atherosclerosis risk" },
        { name: "Exercise Angina", value: "Yes", impact: "positive", magnitude: 0.52, explanation: "Exercise-induced angina confirms cardiac stress under physical load" },
        { name: "Age", value: 63, impact: "positive", magnitude: 0.35, explanation: "Age 63 places patient in higher risk demographic for heart disease" },
      ],
      summary: "This patient presents multiple high-risk indicators for heart disease. The combination of 3 blocked major vessels, significant ST depression during exercise (3.5), and a reversible thalassemia defect strongly suggest coronary artery disease. The low maximum heart rate achieved (120 bpm) and exercise-induced angina further confirm reduced cardiac function. Elevated cholesterol and age compound the risk profile.",
      recommendations: [
        "Immediate cardiology consultation recommended",
        "Coronary angiography to assess vessel blockage",
        "Aggressive lipid management for cholesterol control",
        "Cardiac stress test follow-up with imaging",
      ],
      source: "cached",
    },
  },
  {
    id: "low-risk-female-35",
    label: "Low Risk - Female, 35",
    description: "Normal values across the board, young, no symptoms",
    input: {
      age: 35, sex: 0, cp: 0, trestbps: 118, chol: 190,
      fbs: 0, restecg: 0, thalach: 185, exang: 0,
      oldpeak: 0.0, slope: 0, ca: 0, thal: 1,
    },
    result: {
      prediction: "low_risk",
      confidence: 0.96,
      risk_score: 8,
      features: [
        { name: "Max Heart Rate", value: 185, impact: "negative", magnitude: 0.82, explanation: "Excellent max heart rate (185 bpm) indicates strong cardiac fitness" },
        { name: "Major Vessels", value: "0", impact: "negative", magnitude: 0.78, explanation: "No major vessel blockage detected" },
        { name: "ST Depression", value: 0.0, impact: "negative", magnitude: 0.72, explanation: "No ST depression indicates healthy cardiac response to exercise" },
        { name: "Thalassemia", value: "Normal", impact: "negative", magnitude: 0.68, explanation: "Normal thallium test indicates healthy blood flow" },
        { name: "Age", value: 35, impact: "negative", magnitude: 0.55, explanation: "Young age (35) significantly reduces baseline heart disease risk" },
        { name: "Cholesterol", value: 190, impact: "negative", magnitude: 0.40, explanation: "Cholesterol level (190 mg/dl) is within healthy range" },
      ],
      summary: "This patient shows an excellent cardiovascular health profile. All major indicators are within normal ranges. The young age (35), strong max heart rate (185 bpm), no vessel blockage, and normal thallium test all point to a very low risk of heart disease. No ST depression or exercise-induced angina further confirm healthy cardiac function.",
      recommendations: [
        "Continue regular cardiovascular exercise",
        "Maintain healthy diet and lifestyle",
        "Routine annual checkups sufficient",
      ],
      source: "cached",
    },
  },
  {
    id: "moderate-risk-male-52",
    label: "Moderate Risk - Male, 52",
    description: "Borderline cholesterol, exercise-induced angina, mild ST depression",
    input: {
      age: 52, sex: 1, cp: 1, trestbps: 138, chol: 245,
      fbs: 0, restecg: 1, thalach: 152, exang: 1,
      oldpeak: 1.8, slope: 1, ca: 1, thal: 3,
    },
    result: {
      prediction: "moderate_risk",
      confidence: 0.78,
      risk_score: 56,
      features: [
        { name: "Thalassemia", value: "Reversible Defect", impact: "positive", magnitude: 0.68, explanation: "Reversible defect suggests potential ischemia under stress" },
        { name: "Exercise Angina", value: "Yes", impact: "positive", magnitude: 0.60, explanation: "Exercise-induced angina indicates cardiac stress during physical activity" },
        { name: "ST Depression", value: 1.8, impact: "positive", magnitude: 0.55, explanation: "Moderate ST depression (1.8) suggests some degree of ischemia" },
        { name: "Major Vessels", value: "1", impact: "positive", magnitude: 0.45, explanation: "One blocked vessel indicates early coronary artery disease" },
        { name: "Max Heart Rate", value: 152, impact: "negative", magnitude: 0.35, explanation: "Decent max heart rate (152 bpm) for age 52 is a positive sign" },
        { name: "Cholesterol", value: 245, impact: "positive", magnitude: 0.30, explanation: "Borderline high cholesterol (245 mg/dl) contributes modestly to risk" },
      ],
      summary: "This patient presents a mixed risk profile. The reversible thalassemia defect, exercise-induced angina, and moderate ST depression suggest some degree of cardiac ischemia. However, the reasonable max heart rate and only one blocked vessel suggest the condition may be at an early or manageable stage. The borderline cholesterol adds a modest additional risk factor.",
      recommendations: [
        "Schedule cardiology follow-up within 2-4 weeks",
        "Consider stress echocardiogram for further evaluation",
        "Lifestyle modifications: diet and exercise plan",
        "Monitor cholesterol with follow-up lipid panel in 3 months",
      ],
      source: "cached",
    },
  },
  {
    id: "high-risk-female-68",
    label: "High Risk - Female, 68",
    description: "ST depression, multiple vessel disease, high BP, asymptomatic",
    input: {
      age: 68, sex: 0, cp: 3, trestbps: 165, chol: 290,
      fbs: 1, restecg: 2, thalach: 108, exang: 1,
      oldpeak: 4.2, slope: 2, ca: 2, thal: 3,
    },
    result: {
      prediction: "high_risk",
      confidence: 0.91,
      risk_score: 85,
      features: [
        { name: "ST Depression", value: 4.2, impact: "positive", magnitude: 0.90, explanation: "Severe ST depression (4.2) is a critical indicator of myocardial ischemia" },
        { name: "Major Vessels", value: "2", impact: "positive", magnitude: 0.82, explanation: "Two blocked major vessels indicate significant coronary artery disease" },
        { name: "Max Heart Rate", value: 108, impact: "positive", magnitude: 0.75, explanation: "Very low max heart rate (108 bpm) for age suggests poor cardiac reserve" },
        { name: "Resting Blood Pressure", value: 165, impact: "positive", magnitude: 0.62, explanation: "High resting BP (165 mmHg) indicates hypertension, a major risk factor" },
        { name: "Thalassemia", value: "Reversible Defect", impact: "positive", magnitude: 0.58, explanation: "Reversible defect confirms stress-induced blood flow reduction" },
        { name: "Resting ECG", value: "LV Hypertrophy", impact: "positive", magnitude: 0.50, explanation: "Left ventricular hypertrophy on resting ECG indicates chronic cardiac strain" },
      ],
      summary: "This patient shows severe cardiovascular risk indicators. The extreme ST depression (4.2) combined with 2 blocked vessels and very low max heart rate (108 bpm) suggest significant coronary artery disease. Hypertension (165 mmHg), left ventricular hypertrophy, and elevated fasting blood sugar compound the risk. Despite being asymptomatic for chest pain, the objective test results are concerning.",
      recommendations: [
        "Urgent cardiology referral recommended",
        "Coronary angiography to map vessel blockage",
        "Aggressive blood pressure management",
        "Diabetes screening and management given elevated fasting blood sugar",
        "Echocardiogram to assess LV function",
      ],
      source: "cached",
    },
  },
  {
    id: "low-risk-male-45",
    label: "Low Risk - Male, 45",
    description: "Active lifestyle, excellent max HR, no concerning markers",
    input: {
      age: 45, sex: 1, cp: 0, trestbps: 122, chol: 200,
      fbs: 0, restecg: 0, thalach: 178, exang: 0,
      oldpeak: 0.2, slope: 0, ca: 0, thal: 1,
    },
    result: {
      prediction: "low_risk",
      confidence: 0.92,
      risk_score: 12,
      features: [
        { name: "Major Vessels", value: "0", impact: "negative", magnitude: 0.80, explanation: "No major vessel blockage — coronary arteries are clear" },
        { name: "Max Heart Rate", value: 178, impact: "negative", magnitude: 0.75, explanation: "Excellent max heart rate (178 bpm) for age 45 indicates strong cardiovascular fitness" },
        { name: "Thalassemia", value: "Normal", impact: "negative", magnitude: 0.70, explanation: "Normal thallium test confirms healthy myocardial perfusion" },
        { name: "ST Depression", value: 0.2, impact: "negative", magnitude: 0.65, explanation: "Minimal ST depression (0.2) is within normal range" },
        { name: "Cholesterol", value: 200, impact: "negative", magnitude: 0.30, explanation: "Cholesterol at 200 mg/dl is at the upper boundary of normal" },
        { name: "Age", value: 45, impact: "positive", magnitude: 0.15, explanation: "Age 45 carries a slightly elevated baseline risk compared to younger patients" },
      ],
      summary: "This patient demonstrates strong cardiovascular health. Clear coronary arteries, excellent exercise capacity (max HR 178 bpm), normal thallium test, and minimal ST depression all indicate low risk. Cholesterol is at the boundary of normal (200 mg/dl), which is worth monitoring but not a concern. The typical angina-type chest pain warrants attention but objective tests are reassuring.",
      recommendations: [
        "Continue active lifestyle and regular exercise",
        "Monitor cholesterol annually — borderline at 200 mg/dl",
        "Standard preventive care appropriate",
      ],
      source: "cached",
    },
  },
  {
    id: "moderate-risk-female-58",
    label: "Moderate Risk - Female, 58",
    description: "High BP, atypical angina, but decent heart rate and no vessel disease",
    input: {
      age: 58, sex: 0, cp: 1, trestbps: 155, chol: 260,
      fbs: 0, restecg: 1, thalach: 145, exang: 0,
      oldpeak: 1.2, slope: 1, ca: 0, thal: 2,
    },
    result: {
      prediction: "moderate_risk",
      confidence: 0.72,
      risk_score: 45,
      features: [
        { name: "Resting Blood Pressure", value: 155, impact: "positive", magnitude: 0.65, explanation: "Elevated resting BP (155 mmHg) is a significant hypertension risk factor" },
        { name: "Cholesterol", value: 260, impact: "positive", magnitude: 0.55, explanation: "High cholesterol (260 mg/dl) increases atherosclerosis risk" },
        { name: "Thalassemia", value: "Fixed Defect", impact: "positive", magnitude: 0.50, explanation: "Fixed defect suggests a prior infarction area with permanent damage" },
        { name: "ST Depression", value: 1.2, impact: "positive", magnitude: 0.40, explanation: "Mild ST depression (1.2) suggests minor ischemic changes" },
        { name: "Major Vessels", value: "0", impact: "negative", magnitude: 0.70, explanation: "No major vessel blockage is a strong protective factor" },
        { name: "Exercise Angina", value: "No", impact: "negative", magnitude: 0.55, explanation: "No exercise-induced angina suggests adequate cardiac function under stress" },
      ],
      summary: "This patient has a moderate risk profile driven primarily by hypertension (155 mmHg) and elevated cholesterol (260 mg/dl). The fixed thalassemia defect is concerning and may indicate prior cardiac damage. However, the absence of major vessel blockage and no exercise-induced angina are reassuring protective factors. The mild ST depression warrants monitoring.",
      recommendations: [
        "Blood pressure management — consider antihypertensive medication",
        "Statin therapy evaluation for cholesterol management",
        "Follow-up cardiac imaging to assess fixed defect",
        "Regular exercise within comfortable limits",
        "6-month follow-up with repeat stress test",
      ],
      source: "cached",
    },
  },
];
