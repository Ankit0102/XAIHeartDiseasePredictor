"use client";

import { useState } from "react";
import { api } from "~/trpc/react";
import type { PatientInput, PredictionResult } from "~/lib/sample-data";
import { PatientForm } from "~/app/_components/patient-form";
import { Results } from "~/app/_components/results";

export default function Home() {
  const [selectedInput, setSelectedInput] = useState<PatientInput | undefined>();
  const [result, setResult] = useState<PredictionResult | null>(null);

  const samples = api.heart.samplePatients.useQuery();
  const predict = api.heart.predict.useMutation({
    onSuccess: (data) => setResult(data),
  });

  const handleSampleSelect = (id: string) => {
    const sample = samples.data?.find((s) => s.id === id);
    if (sample) {
      setSelectedInput({ ...sample.input });
      setResult(null);
    }
  };

  const handlePredict = (data: PatientInput) => {
    setResult(null);
    predict.mutate(data);
  };

  return (
    <main className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">
                XAI Heart Disease Predictor
              </h1>
              <p className="mt-0.5 text-xs text-slate-400">
                Explainable AI for Machine Learning Heart Disease Prediction
                &mdash; Master Thesis Demo
              </p>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
                Cleveland Dataset
              </span>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
                SHAP + LIME
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* How it works banner */}
        <div className="mb-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-xs text-blue-400">
              i
            </div>
            <div className="text-sm text-blue-300/80">
              <strong className="text-blue-300">How it works:</strong> Enter
              patient data or select a sample profile below. The app uses{" "}
              <strong>Gemini AI</strong> to analyze cardiovascular risk factors
              and provide explainable predictions (SHAP-style feature
              analysis). Works with sample data when no API key is configured.
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Left: Form */}
          <div className="lg:col-span-2">
            <div className="sticky top-6 rounded-xl border border-slate-700 bg-slate-800 p-5">
              <h2 className="mb-1 text-sm font-semibold text-white">
                Patient Data
              </h2>
              <p className="mb-4 text-xs text-slate-500">
                13 features from the Cleveland Heart Disease Dataset
              </p>

              {/* Sample Patient Selector */}
              <div className="mb-4">
                <label className="mb-1 block text-xs font-medium text-slate-400">
                  Quick Load Sample Patient
                </label>
                <select
                  onChange={(e) => handleSampleSelect(e.target.value)}
                  defaultValue=""
                  className="w-full rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-sm text-blue-300 focus:border-blue-500 focus:outline-none"
                >
                  <option value="" disabled>
                    Select a sample patient...
                  </option>
                  {samples.data?.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4 h-px bg-slate-700" />

              <PatientForm
                initialValues={selectedInput}
                onSubmit={handlePredict}
                isLoading={predict.isPending}
              />

              {predict.error && (
                <div className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
                  Error: {predict.error.message}
                </div>
              )}
            </div>
          </div>

          {/* Right: Results */}
          <div className="lg:col-span-3">
            {result ? (
              <Results result={result} />
            ) : (
              <div className="flex h-96 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-800/30">
                <div className="text-center">
                  <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-slate-800">
                    <svg
                      className="h-8 w-8 text-slate-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-slate-500">
                    Select a sample patient or enter data and click
                  </p>
                  <p className="text-sm font-medium text-slate-400">
                    &ldquo;Predict Heart Disease Risk&rdquo;
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    Results will appear here with XAI feature analysis
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
