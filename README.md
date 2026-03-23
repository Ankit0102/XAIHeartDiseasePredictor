# Heart Disease Risk Predictor — XAI Demo

An Explainable AI web application that predicts cardiovascular disease risk and shows **why** the prediction was made, using SHAP and LIME-style feature attribution on the Cleveland Heart Disease Dataset.

**Master Thesis · Ankit Kumar Singh · VIT Bhopal**

## Features

- Predict heart disease risk from 13 clinical features (age, blood pressure, cholesterol, ECG, etc.)
- Visual feature attribution — see which factors increase or decrease risk and by how much
- Risk score (0–100) with confidence level and classification (high / moderate / low)
- Clinical summary and actionable recommendations
- 6 pre-loaded sample patients for quick demo
- Graceful fallback to cached results when the ML model is unavailable

## Tech Stack

- **Next.js 16** (App Router) + **TypeScript**
- **tRPC** — type-safe API layer
- **TanStack React Query** — server state management
- **Tailwind CSS** — styling
- **Zod** — input validation
- **Google Generative AI** — ML prediction model

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Create a `.env` file:

```env
GEMINI_API_KEY=your_api_key_here   # Optional — app works without it using cached results
```

## How It Works

1. User enters patient data (or selects a sample patient)
2. Data is validated and sent to the server via tRPC
3. The ML model analyzes all 13 features and returns a structured prediction with per-feature explanations
4. If the ML model is unavailable, the closest sample patient is matched via Euclidean distance
5. Results are displayed with a risk gauge, feature contribution bars, clinical summary, and recommendations

For a detailed explanation, see [ABOUT.md](ABOUT.md) or [ABOUT.pdf](ABOUT.pdf).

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
│   ├── gemini.ts             # ML model integration
│   └── sample-data.ts        # Sample patients, types, feature labels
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

## Disclaimer

This is an educational demo for a Master's thesis. It is **not** a substitute for professional medical advice, diagnosis, or treatment.
