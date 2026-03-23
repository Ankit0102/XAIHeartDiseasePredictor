# XAI Heart Disease Prediction Demo

A Master's thesis project by **Ankit Kumar Singh** (VIT Bhopal) that demonstrates **Explainable AI (XAI)** for cardiovascular disease risk prediction using the Cleveland Heart Disease Dataset.

## What Does This App Do?

This is an educational web application that:

- **Predicts cardiovascular disease risk** using 13 clinical patient features
- **Explains the prediction** using SHAP-style feature contribution visualization — showing which factors increase or decrease risk and by how much
- **Generates clinical recommendations** based on the predicted risk level
- Provides **pre-loaded sample patient profiles** (6 scenarios across high/moderate/low risk) for quick demonstration

> **Disclaimer**: This is for educational and demo purposes only — not for real clinical use.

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

## How It Works

### Architecture

```
Browser (React)
  └─ Patient Form / Sample Selector
       └─ tRPC Mutation (predict)
            └─ Next.js API Route (/api/trpc)
                 └─ Heart Router
                      ├─ ML Model Prediction (if API key is configured)
                      └─ Sample-Based Fallback (Euclidean distance matching)
```

### Data Flow

1. **User inputs patient data** via an interactive form with 13 medical parameters, or selects a pre-built sample patient
2. **Data is sent to the server** through a tRPC mutation call
3. **Server validates input** using a Zod schema
4. **Prediction is generated** via one of two paths:
   - **ML Model**: Patient data is formatted and sent to an ML model that analyzes the features and returns a structured risk assessment with feature-level explanations
   - **Sample Fallback**: If the ML model is unavailable, the app calculates Euclidean distance against 6 sample patient profiles and returns the closest match's prediction
5. **Results are displayed** with a visual risk gauge, feature contribution bars, a clinical summary, and actionable recommendations

### Prediction Output

Each prediction returns:

- **Risk classification**: `high_risk`, `moderate_risk`, or `low_risk`
- **Confidence score**: 0–1 (how certain the model is)
- **Risk score**: 0–100 (numerical assessment)
- **Feature contributions**: Per-feature impact (positive/negative), magnitude, and clinical explanation
- **Clinical summary**: 2–4 sentence overview
- **Recommendations**: Actionable next steps for the patient
- **Source**: Whether the prediction came from the ML model or sample data

## The 13 Clinical Features (Cleveland Dataset)

| # | Feature | Description | Range/Values |
|---|---------|-------------|--------------|
| 1 | Age | Patient age | 20–90 years |
| 2 | Sex | Biological sex | 0 = Female, 1 = Male |
| 3 | Chest Pain Type (cp) | Type of chest pain | 0 = Typical Angina, 1 = Atypical, 2 = Non-anginal, 3 = Asymptomatic |
| 4 | Resting BP (trestbps) | Resting blood pressure | 90–200 mmHg |
| 5 | Cholesterol (chol) | Serum cholesterol | 100–600 mg/dl |
| 6 | Fasting Blood Sugar (fbs) | > 120 mg/dl | 0 = No, 1 = Yes |
| 7 | Resting ECG (restecg) | ECG results | 0 = Normal, 1 = ST-T abnormality, 2 = LV hypertrophy |
| 8 | Max Heart Rate (thalach) | Maximum heart rate achieved | 60–220 bpm |
| 9 | Exercise Angina (exang) | Exercise-induced angina | 0 = No, 1 = Yes |
| 10 | ST Depression (oldpeak) | ST depression from exercise | 0–6 |
| 11 | ST Slope (slope) | Slope of peak exercise ST | 0 = Upsloping, 1 = Flat, 2 = Downsloping |
| 12 | Major Vessels (ca) | Vessels colored by fluoroscopy | 0–3 |
| 13 | Thalassemia (thal) | Blood disorder type | 1 = Normal, 2 = Fixed defect, 3 = Reversible defect |

## Sample Patients

The app includes 6 pre-built patient profiles for demonstration:

| Profile | Age | Sex | Risk Level |
|---------|-----|-----|------------|
| High Risk Male | 63 | Male | High (multiple vessel disease) |
| Low Risk Female | 35 | Female | Low (excellent cardiovascular health) |
| Moderate Risk Male | 52 | Male | Moderate (early coronary artery disease) |
| High Risk Female | 68 | Female | High (severe ST depression) |
| Low Risk Male | 45 | Male | Low (active, fit lifestyle) |
| Moderate Risk Female | 58 | Female | Moderate (hypertension, high cholesterol) |

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | No | API key for the ML prediction model. If not set, the app falls back to sample-based predictions. |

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
│       └── results.tsx       # Risk gauge, feature bars, summary, recommendations
├── server/
│   ├── api/
│   │   ├── root.ts           # tRPC app router
│   │   ├── trpc.ts           # tRPC initialization
│   │   └── routers/
│   │       └── heart.ts      # Prediction endpoint + sample patients query
│   └── lib/
│       ├── gemini.ts         # ML model integration (prediction + parsing)
│       └── sample-data.ts    # 6 sample patients + type definitions
└── trpc/
    ├── react.tsx             # tRPC React Query provider
    └── server.ts             # Server-side tRPC caller
```
