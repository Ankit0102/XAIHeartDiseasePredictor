"use client";

import { useState, useEffect, useRef } from "react";
import type { PatientInput } from "~/lib/sample-data";
import {
  CP_OPTIONS,
  RESTECG_OPTIONS,
  SLOPE_OPTIONS,
  THAL_OPTIONS,
} from "~/lib/sample-data";

interface PatientFormProps {
  initialValues?: PatientInput;
  onSubmit: (data: PatientInput) => void;
  isLoading: boolean;
}

const DEFAULT_VALUES: PatientInput = {
  age: 50,
  sex: 1,
  cp: 0,
  trestbps: 130,
  chol: 220,
  fbs: 0,
  restecg: 0,
  thalach: 150,
  exang: 0,
  oldpeak: 1.0,
  slope: 0,
  ca: 0,
  thal: 1,
};

export function PatientForm({
  initialValues,
  onSubmit,
  isLoading,
}: PatientFormProps) {
  const [form, setForm] = useState<PatientInput>(
    initialValues ?? DEFAULT_VALUES,
  );
  const prevInitial = useRef(initialValues);

  useEffect(() => {
    if (
      initialValues &&
      JSON.stringify(initialValues) !== JSON.stringify(prevInitial.current)
    ) {
      setForm(initialValues);
      prevInitial.current = initialValues;
    }
  }, [initialValues]);

  const updateField = <K extends keyof PatientInput>(
    key: K,
    value: PatientInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {/* Age */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Age
          </label>
          <input
            type="number"
            min={20}
            max={90}
            value={form.age}
            onChange={(e) => updateField("age", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Sex */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Sex
          </label>
          <select
            value={form.sex}
            onChange={(e) => updateField("sex", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            <option value={1}>Male</option>
            <option value={0}>Female</option>
          </select>
        </div>

        {/* Chest Pain Type */}
        <div className="col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Chest Pain Type
          </label>
          <select
            value={form.cp}
            onChange={(e) => updateField("cp", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            {CP_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Resting BP */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Resting BP (mmHg)
          </label>
          <input
            type="number"
            min={90}
            max={200}
            value={form.trestbps}
            onChange={(e) => updateField("trestbps", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Cholesterol */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Cholesterol (mg/dl)
          </label>
          <input
            type="number"
            min={100}
            max={600}
            value={form.chol}
            onChange={(e) => updateField("chol", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Fasting Blood Sugar */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Fasting Blood Sugar &gt; 120
          </label>
          <select
            value={form.fbs}
            onChange={(e) => updateField("fbs", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            <option value={0}>No</option>
            <option value={1}>Yes</option>
          </select>
        </div>

        {/* Resting ECG */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Resting ECG
          </label>
          <select
            value={form.restecg}
            onChange={(e) => updateField("restecg", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            {RESTECG_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Max Heart Rate */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Max Heart Rate (bpm)
          </label>
          <input
            type="number"
            min={60}
            max={220}
            value={form.thalach}
            onChange={(e) => updateField("thalach", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Exercise Angina */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Exercise Induced Angina
          </label>
          <select
            value={form.exang}
            onChange={(e) => updateField("exang", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            <option value={0}>No</option>
            <option value={1}>Yes</option>
          </select>
        </div>

        {/* ST Depression */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            ST Depression (oldpeak)
          </label>
          <input
            type="number"
            min={0}
            max={6}
            step={0.1}
            value={form.oldpeak}
            onChange={(e) => updateField("oldpeak", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* ST Slope */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            ST Slope
          </label>
          <select
            value={form.slope}
            onChange={(e) => updateField("slope", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            {SLOPE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Major Vessels */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Major Vessels (0-3)
          </label>
          <select
            value={form.ca}
            onChange={(e) => updateField("ca", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            {[0, 1, 2, 3].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>

        {/* Thalassemia */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Thalassemia
          </label>
          <select
            value={form.thal}
            onChange={(e) => updateField("thal", Number(e.target.value))}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            {THAL_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="h-4 w-4 animate-spin"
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
            Analyzing...
          </span>
        ) : (
          "Predict Heart Disease Risk"
        )}
      </button>
    </form>
  );
}
