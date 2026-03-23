"use client";

import { useState, useEffect } from "react";
import { api } from "~/trpc/react";
import type { PatientInput, PredictionResult } from "~/lib/sample-data";
import { PatientForm } from "~/app/_components/patient-form";
import { Results } from "~/app/_components/results";

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-[slideUp_0.3s_ease-out]">
      <div className="flex items-center gap-3 rounded-xl border border-stone-700/60 bg-stone-900 px-5 py-3 shadow-2xl shadow-black/40">
        <svg
          className="h-4 w-4 shrink-0 animate-spin text-rose-400"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
        <span className="text-sm text-stone-300">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 text-stone-600 transition-colors hover:text-stone-400"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const [selectedInput, setSelectedInput] = useState<PatientInput | undefined>();
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const samples = api.heart.samplePatients.useQuery();
  const predict = api.heart.predict.useMutation({
    onSuccess: (data) => {
      // Check if cold_start flag is set (ML model was warming up)
      const response = data as PredictionResult & { cold_start?: boolean };
      if (response.cold_start) {
        setToast("ML model is warming up (cold start). Showing cached results — retry in a moment for live inference.");
      }
      setResult(response);
    },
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
    <main className="min-h-screen bg-stone-950">
      {/* Subtle grid texture */}
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.015)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Toast */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Header */}
      <header className="relative border-b border-stone-800/60">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-rose-400/70">
            Master Thesis &middot; Ankit Kumar Singh &middot; VIT Bhopal
          </p>
          <h1 className="text-2xl font-light tracking-tight text-stone-100 sm:text-3xl">
            Heart Disease Risk
            <span className="ml-2 font-semibold text-rose-400">Predictor</span>
          </h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-stone-500">
            Explainable AI predictions using the Cleveland Heart Disease
            Dataset, with SHAP and LIME feature attribution.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded border border-stone-800 bg-stone-900/50 px-2.5 py-1 text-[11px] font-medium text-stone-500">
              Cleveland Dataset
            </span>
            <span className="rounded border border-stone-800 bg-stone-900/50 px-2.5 py-1 text-[11px] font-medium text-stone-500">
              SHAP
            </span>
            <span className="rounded border border-stone-800 bg-stone-900/50 px-2.5 py-1 text-[11px] font-medium text-stone-500">
              LIME
            </span>
            <span className="rounded border border-stone-800 bg-stone-900/50 px-2.5 py-1 text-[11px] font-medium text-stone-500">
              13 Features
            </span>
          </div>
        </div>
      </header>

      <div className="relative mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-8">
              <div className="rounded-2xl border border-stone-800/60 bg-stone-900/40 p-6">
                <div className="mb-5 flex items-baseline justify-between">
                  <h2 className="text-base font-medium text-stone-200">
                    Patient Profile
                  </h2>
                  <span className="text-[11px] text-stone-600">
                    13 clinical features
                  </span>
                </div>

                {/* Sample Patient Selector */}
                <div className="mb-5">
                  <label className="mb-1.5 block text-xs font-medium text-stone-500">
                    Load a sample patient
                  </label>
                  <select
                    onChange={(e) => handleSampleSelect(e.target.value)}
                    defaultValue=""
                    className="w-full rounded-lg border border-rose-500/20 bg-rose-500/5 px-3 py-2.5 text-sm text-rose-300 transition-colors focus:border-rose-500/40 focus:outline-none"
                  >
                    <option value="" disabled>
                      Choose one...
                    </option>
                    {samples.data?.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-5 border-t border-dashed border-stone-800/60" />

                <PatientForm
                  initialValues={selectedInput}
                  onSubmit={handlePredict}
                  isLoading={predict.isPending}
                />

                {predict.error && (
                  <div className="mt-4 rounded-lg border border-red-500/20 bg-red-950/30 p-3 text-xs text-red-400">
                    {predict.error.message}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Results */}
          <div className="lg:col-span-7">
            {result ? (
              <Results result={result} />
            ) : (
              <div className="flex h-[28rem] flex-col items-center justify-center rounded-2xl border border-dashed border-stone-800/40">
                <svg
                  className="mb-4 h-10 w-10 text-stone-800"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                <p className="text-sm text-stone-600">
                  Enter patient data and run a prediction
                </p>
                <p className="mt-1 text-xs text-stone-700">
                  XAI feature analysis will appear here
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
