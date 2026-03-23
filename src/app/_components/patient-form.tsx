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

const inputClass =
  "w-full rounded-lg border border-stone-700/60 bg-stone-800/50 px-3 py-2 text-sm text-stone-200 placeholder-stone-600 transition-colors focus:border-rose-500/40 focus:bg-stone-800 focus:outline-none";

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
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Demographics */}
      <fieldset>
        <legend className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-600">
          Demographics
        </legend>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs text-stone-500">Age</label>
            <input
              type="number"
              min={20}
              max={90}
              value={form.age}
              onChange={(e) => updateField("age", Number(e.target.value))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-stone-500">Sex</label>
            <select
              value={form.sex}
              onChange={(e) => updateField("sex", Number(e.target.value))}
              className={inputClass}
            >
              <option value={1}>Male</option>
              <option value={0}>Female</option>
            </select>
          </div>
        </div>
      </fieldset>

      {/* Symptoms */}
      <fieldset>
        <legend className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-600">
          Symptoms
        </legend>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs text-stone-500">
              Chest Pain Type
            </label>
            <select
              value={form.cp}
              onChange={(e) => updateField("cp", Number(e.target.value))}
              className={inputClass}
            >
              {CP_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-stone-500">
                Exercise Angina
              </label>
              <select
                value={form.exang}
                onChange={(e) => updateField("exang", Number(e.target.value))}
                className={inputClass}
              >
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-stone-500">
                Fasting BS &gt; 120
              </label>
              <select
                value={form.fbs}
                onChange={(e) => updateField("fbs", Number(e.target.value))}
                className={inputClass}
              >
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>
          </div>
        </div>
      </fieldset>

      {/* Vitals */}
      <fieldset>
        <legend className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-600">
          Vitals &amp; Labs
        </legend>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs text-stone-500">
              Resting BP
              <span className="ml-1 text-stone-700">mmHg</span>
            </label>
            <input
              type="number"
              min={90}
              max={200}
              value={form.trestbps}
              onChange={(e) => updateField("trestbps", Number(e.target.value))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-stone-500">
              Cholesterol
              <span className="ml-1 text-stone-700">mg/dl</span>
            </label>
            <input
              type="number"
              min={100}
              max={600}
              value={form.chol}
              onChange={(e) => updateField("chol", Number(e.target.value))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-stone-500">
              Max Heart Rate
              <span className="ml-1 text-stone-700">bpm</span>
            </label>
            <input
              type="number"
              min={60}
              max={220}
              value={form.thalach}
              onChange={(e) => updateField("thalach", Number(e.target.value))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-stone-500">
              Resting ECG
            </label>
            <select
              value={form.restecg}
              onChange={(e) => updateField("restecg", Number(e.target.value))}
              className={inputClass}
            >
              {RESTECG_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      {/* ECG Details */}
      <fieldset>
        <legend className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-600">
          ECG &amp; Vessel Data
        </legend>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs text-stone-500">
              ST Depression
            </label>
            <input
              type="number"
              min={0}
              max={6}
              step={0.1}
              value={form.oldpeak}
              onChange={(e) => updateField("oldpeak", Number(e.target.value))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-stone-500">
              ST Slope
            </label>
            <select
              value={form.slope}
              onChange={(e) => updateField("slope", Number(e.target.value))}
              className={inputClass}
            >
              {SLOPE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-stone-500">
              Major Vessels
              <span className="ml-1 text-stone-700">0-3</span>
            </label>
            <select
              value={form.ca}
              onChange={(e) => updateField("ca", Number(e.target.value))}
              className={inputClass}
            >
              {[0, 1, 2, 3].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-stone-500">
              Thalassemia
            </label>
            <select
              value={form.thal}
              onChange={(e) => updateField("thal", Number(e.target.value))}
              className={inputClass}
            >
              {THAL_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-2 w-full rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-600/20 transition-all hover:bg-rose-500 hover:shadow-rose-500/30 disabled:cursor-not-allowed disabled:opacity-50"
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
          "Run Prediction"
        )}
      </button>
    </form>
  );
}
