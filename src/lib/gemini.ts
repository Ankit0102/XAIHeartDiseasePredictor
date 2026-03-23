import { GoogleGenerativeAI } from "@google/generative-ai";
import type { PatientInput, PredictionResult } from "./sample-data";
import {
  CP_OPTIONS,
  RESTECG_OPTIONS,
  SLOPE_OPTIONS,
  THAL_OPTIONS,
} from "./sample-data";

function formatPatientForPrompt(input: PatientInput): string {
  const sexLabel = input.sex === 1 ? "Male" : "Female";
  const cpLabel = CP_OPTIONS.find((o) => o.value === input.cp)?.label ?? String(input.cp);
  const restecgLabel = RESTECG_OPTIONS.find((o) => o.value === input.restecg)?.label ?? String(input.restecg);
  const slopeLabel = SLOPE_OPTIONS.find((o) => o.value === input.slope)?.label ?? String(input.slope);
  const thalLabel = THAL_OPTIONS.find((o) => o.value === input.thal)?.label ?? String(input.thal);

  return `
Patient Data (Cleveland Heart Disease Dataset Features):
- Age: ${input.age}
- Sex: ${sexLabel}
- Chest Pain Type: ${cpLabel}
- Resting Blood Pressure: ${input.trestbps} mmHg
- Cholesterol: ${input.chol} mg/dl
- Fasting Blood Sugar > 120 mg/dl: ${input.fbs === 1 ? "Yes" : "No"}
- Resting ECG: ${restecgLabel}
- Maximum Heart Rate Achieved: ${input.thalach} bpm
- Exercise Induced Angina: ${input.exang === 1 ? "Yes" : "No"}
- ST Depression (oldpeak): ${input.oldpeak}
- Slope of Peak Exercise ST Segment: ${slopeLabel}
- Number of Major Vessels Colored by Fluoroscopy: ${input.ca}
- Thalassemia: ${thalLabel}
`.trim();
}

const SYSTEM_PROMPT = `You are a clinical decision support AI that analyzes patient cardiovascular data based on the Cleveland Heart Disease Dataset features. Your role is to assess heart disease risk and provide explainable, SHAP-style feature contribution analysis.

You must respond with ONLY valid JSON (no markdown, no code blocks) in this exact format:
{
  "prediction": "high_risk" | "moderate_risk" | "low_risk",
  "confidence": <number between 0 and 1>,
  "risk_score": <number between 0 and 100>,
  "features": [
    {
      "name": "<human readable feature name>",
      "value": "<the patient's value for this feature>",
      "impact": "positive" | "negative",
      "magnitude": <number between 0 and 1>,
      "explanation": "<one sentence explaining why this feature contributes to or reduces risk>"
    }
  ],
  "summary": "<2-4 sentence clinical summary explaining the overall risk assessment>",
  "recommendations": ["<recommendation 1>", "<recommendation 2>", ...]
}

Rules:
- "positive" impact means the feature INCREASES heart disease risk
- "negative" impact means the feature DECREASES heart disease risk
- Sort features by magnitude (highest first)
- Include 5-7 most important features
- Base your analysis on established cardiology knowledge and the Cleveland dataset patterns
- Be specific about values and their clinical significance
- Recommendations should be actionable clinical next steps

IMPORTANT: This is for educational/demo purposes only. Always include a disclaimer that this is not a substitute for professional medical advice.`;

export async function predictWithGemini(
  apiKey: string,
  input: PatientInput,
): Promise<PredictionResult> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

  const patientText = formatPatientForPrompt(input);

  const result = await model.generateContent({
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `${SYSTEM_PROMPT}\n\nAnalyze this patient's heart disease risk:\n\n${patientText}`,
          },
        ],
      },
    ],
  });

  const text = result.response.text();

  // Clean potential markdown code blocks from response
  const cleaned = text
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .trim();

  const parsed = JSON.parse(cleaned) as Omit<PredictionResult, "source">;

  return {
    ...parsed,
    source: "ml_model",
  };
}
