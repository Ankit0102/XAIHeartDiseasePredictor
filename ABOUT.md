# XAI Heart Disease Prediction Demo

A Master's thesis project by **Ankit Kumar Singh** (VIT Bhopal).

## The Problem

Heart disease is one of the leading causes of death worldwide. Doctors use clinical data — blood pressure, cholesterol levels, ECG readings, exercise test results — to assess a patient's risk. But interpreting how all these factors interact to produce a risk level is complex, even for experienced clinicians.

Machine learning models can learn these patterns from historical patient data and make predictions. However, most ML models act as black boxes — they output a prediction but don't explain *why*. A doctor can't act on a prediction they don't understand or trust.

## The Solution: Explainable AI (XAI)

This app doesn't just predict heart disease risk — it **explains the prediction**. For every patient assessment, it breaks down exactly which clinical features pushed the risk up or down, and by how much. This is called **feature attribution**, inspired by techniques like SHAP (SHapley Additive exPlanations) and LIME (Local Interpretable Model-agnostic Explanations).

The result: a prediction that a doctor (or student) can inspect, understand, and reason about.

## What the App Does

1. Takes **13 clinical measurements** from a patient (the same features used in the Cleveland Heart Disease Dataset — a standard benchmark in medical ML research)
2. Sends them to an **ML model** for risk analysis
3. Returns a **risk score** (0–100), a **classification** (high / moderate / low risk), and a **confidence level**
4. Shows **feature contributions** — a visual breakdown of which factors increased risk (e.g., high cholesterol, abnormal ECG) and which were protective (e.g., good max heart rate, no exercise-induced angina)
5. Provides a **clinical summary** and **actionable recommendations**

If the ML model is unavailable (e.g., no API key configured, or the model is warming up), the app falls back to **cached results** — it finds the closest matching patient from 6 pre-computed sample profiles using Euclidean distance and returns that result.

> **Disclaimer**: This is for educational and demo purposes only — not for real clinical use.

## The 13 Clinical Features

These come from the Cleveland Heart Disease Dataset, a widely-used dataset in medical ML research with 303 patient records and 13 attributes:

| # | Feature | What It Measures | Values |
|---|---------|-----------------|--------|
| 1 | **Age** | Patient age | 20–90 years |
| 2 | **Sex** | Biological sex | 0 = Female, 1 = Male |
| 3 | **Chest Pain Type** (cp) | Type of chest pain experienced | 0 = Typical Angina, 1 = Atypical, 2 = Non-anginal, 3 = Asymptomatic |
| 4 | **Resting BP** (trestbps) | Blood pressure at rest | 90–200 mmHg |
| 5 | **Cholesterol** (chol) | Serum cholesterol level | 100–600 mg/dl |
| 6 | **Fasting Blood Sugar** (fbs) | Whether fasting blood sugar > 120 mg/dl | 0 = No, 1 = Yes |
| 7 | **Resting ECG** (restecg) | Electrocardiogram results at rest | 0 = Normal, 1 = ST-T wave abnormality, 2 = Left ventricular hypertrophy |
| 8 | **Max Heart Rate** (thalach) | Highest heart rate achieved during exercise | 60–220 bpm |
| 9 | **Exercise Angina** (exang) | Chest pain triggered by exercise | 0 = No, 1 = Yes |
| 10 | **ST Depression** (oldpeak) | ST segment depression induced by exercise relative to rest | 0–6 |
| 11 | **ST Slope** (slope) | Slope of the peak exercise ST segment | 0 = Upsloping, 1 = Flat, 2 = Downsloping |
| 12 | **Major Vessels** (ca) | Number of major vessels colored by fluoroscopy | 0–3 |
| 13 | **Thalassemia** (thal) | Blood disorder affecting hemoglobin | 1 = Normal, 2 = Fixed defect, 3 = Reversible defect |

## How the App Works

### Architecture

```
Browser (React)
  └─ Patient Form / Sample Selector
       └─ tRPC Mutation (predict)
            └─ Next.js API Route (/api/trpc)
                 └─ Heart Router
                      ├─ ML Model (live inference)
                      └─ Cached Result Fallback (Euclidean distance matching)
```

### Step by Step

1. The user fills in 13 clinical fields in a form (or picks a pre-built sample patient)
2. The form data is sent to the server via a **tRPC mutation** — a type-safe RPC call that ensures the client and server agree on the exact shape of the data
3. The server **validates the input** using a Zod schema (e.g., age must be 20–90, cholesterol 100–600)
4. The server sends the patient data to an **ML model** which:
   - Analyzes all 13 features together
   - Classifies the patient as high, moderate, or low risk
   - Assigns a numerical risk score and confidence level
   - Computes per-feature contributions (how much each feature pushed the prediction toward or away from risk)
   - Generates a clinical summary and recommendations
5. If the ML model is unavailable, the server calculates **Euclidean distance** between the input and 6 pre-computed sample patients, returning the closest match's cached result
6. The result is displayed with:
   - A **risk score** (large number with color-coded risk level)
   - **Feature attribution bars** — red bars for risk factors, green bars for protective factors, with hover tooltips explaining each
   - A **clinical summary** paragraph
   - Numbered **recommendations**

### What a Prediction Looks Like

```typescript
{
  prediction: "high_risk" | "moderate_risk" | "low_risk",
  confidence: 0–1,
  risk_score: 0–100,
  features: [
    {
      name: "Major Vessels",
      value: 3,
      impact: "positive",      // increases risk
      magnitude: 0.85,         // strong contributor
      explanation: "3 vessels colored by fluoroscopy indicates..."
    },
    // ... more features
  ],
  summary: "Clinical summary text...",
  recommendations: ["Recommendation 1", "Recommendation 2", ...],
  source: "ml_model" | "cached"
}
```

## Sample Patients

The app includes 6 pre-built patient profiles for quick demonstration:

| Profile | Age | Sex | Risk Level |
|---------|-----|-----|------------|
| High Risk Male | 63 | Male | High (multiple vessel disease) |
| Low Risk Female | 35 | Female | Low (excellent cardiovascular health) |
| Moderate Risk Male | 52 | Male | Moderate (early coronary artery disease) |
| High Risk Female | 68 | Female | High (severe ST depression) |
| Low Risk Male | 45 | Male | Low (active, fit lifestyle) |
| Moderate Risk Female | 58 | Female | Moderate (hypertension, high cholesterol) |

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| API Layer | tRPC (type-safe client-server communication) |
| State Management | TanStack React Query |
| Validation | Zod |
| ML Model | Google Generative AI (used as an ML prediction model) |

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | No | API key for the ML prediction model. If not set, the app falls back to cached sample results. |

## Running the App

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`.

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main page — form, sample selector, results
│   ├── layout.tsx            # Root layout with tRPC provider
│   └── _components/
│       ├── patient-form.tsx  # 13-field patient data input form
│       └── results.tsx       # Risk score, feature bars, summary, recommendations
├── lib/
│   ├── gemini.ts             # ML model integration (prediction + response parsing)
│   └── sample-data.ts        # 6 sample patients, types, feature labels
├── server/
│   └── api/
│       ├── root.ts           # tRPC app router
│       ├── trpc.ts           # tRPC initialization
│       └── routers/
│           └── heart.ts      # predict mutation + samplePatients query
└── trpc/
    ├── react.tsx             # tRPC React Query provider
    └── server.ts             # Server-side tRPC caller
```
