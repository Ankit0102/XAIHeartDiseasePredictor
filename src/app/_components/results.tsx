"use client";

import type { PredictionResult } from "~/lib/sample-data";

interface ResultsProps {
  result: PredictionResult;
}

const riskConfig = {
  high_risk: {
    label: "High Risk",
    textColor: "text-red-400",
    borderColor: "border-red-500/20",
    bgColor: "bg-red-950/30",
    dotColor: "bg-red-500",
    barBg: "bg-red-500/10",
  },
  moderate_risk: {
    label: "Moderate Risk",
    textColor: "text-amber-400",
    borderColor: "border-amber-500/20",
    bgColor: "bg-amber-950/30",
    dotColor: "bg-amber-500",
    barBg: "bg-amber-500/10",
  },
  low_risk: {
    label: "Low Risk",
    textColor: "text-emerald-400",
    borderColor: "border-emerald-500/20",
    bgColor: "bg-emerald-950/30",
    dotColor: "bg-emerald-500",
    barBg: "bg-emerald-500/10",
  },
};

function RiskScore({
  score,
  prediction,
}: {
  score: number;
  prediction: string;
}) {
  const config =
    riskConfig[prediction as keyof typeof riskConfig] ??
    riskConfig.moderate_risk;

  return (
    <div className="flex items-end gap-3">
      <span className={`text-5xl font-extralight tabular-nums tracking-tight ${config.textColor}`}>
        {score}
      </span>
      <div className="mb-1.5">
        <span className="text-sm text-stone-600">/100</span>
        <div className="mt-1 flex items-center gap-1.5">
          <div className={`h-2 w-2 rounded-full ${config.dotColor}`} />
          <span className={`text-xs font-medium ${config.textColor}`}>
            {config.label}
          </span>
        </div>
      </div>
    </div>
  );
}

function FeatureRow({
  name,
  value,
  impact,
  magnitude,
  explanation,
}: {
  name: string;
  value: number | string;
  impact: "positive" | "negative";
  magnitude: number;
  explanation: string;
}) {
  const isRisk = impact === "positive";
  const barColor = isRisk ? "bg-red-500/70" : "bg-emerald-500/70";
  const sign = isRisk ? "+" : "-";
  const textColor = isRisk ? "text-red-400/80" : "text-emerald-400/80";
  const width = Math.max(magnitude * 100, 6);

  return (
    <div className="group relative py-2">
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <span className="truncate text-sm text-stone-300">{name}</span>
        <div className="flex shrink-0 items-center gap-3">
          <span className="text-xs text-stone-600">{String(value)}</span>
          <span className={`font-mono text-xs ${textColor}`}>
            {sign}{(magnitude * 100).toFixed(0)}%
          </span>
        </div>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-stone-800">
        <div
          className={`h-full rounded-full ${barColor} transition-all duration-700 ease-out`}
          style={{ width: `${width}%` }}
        />
      </div>
      {/* Tooltip */}
      <div className="pointer-events-none absolute -top-14 left-0 z-10 w-72 rounded-lg border border-stone-700 bg-stone-900 p-2.5 text-xs leading-relaxed text-stone-400 opacity-0 shadow-xl transition-opacity group-hover:opacity-100">
        {explanation}
      </div>
    </div>
  );
}

export function Results({ result }: ResultsProps) {
  const config = riskConfig[result.prediction] ?? riskConfig.moderate_risk;

  const riskFactors = result.features.filter((f) => f.impact === "positive");
  const protectiveFactors = result.features.filter(
    (f) => f.impact === "negative",
  );

  return (
    <div className="space-y-6">
      {/* Risk Score Card */}
      <div
        className={`rounded-2xl border ${config.borderColor} ${config.bgColor} p-6`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <RiskScore score={result.risk_score} prediction={result.prediction} />
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-stone-500">
              {(result.confidence * 100).toFixed(0)}% confidence
            </span>
            <span
              className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                result.source === "ml_model"
                  ? "border-blue-500/20 bg-blue-500/10 text-blue-400"
                  : "border-stone-700 bg-stone-800 text-stone-500"
              }`}
            >
              {result.source === "ml_model" ? "ML Model" : "Cached Result"}
            </span>
          </div>
        </div>
      </div>

      {/* Feature Contributions */}
      <div className="rounded-2xl border border-stone-800/60 bg-stone-900/40 p-6">
        <div className="mb-1 flex items-baseline justify-between">
          <h3 className="text-sm font-medium text-stone-200">
            Feature Attribution
          </h3>
          <span className="text-[11px] text-stone-600">
            hover for details
          </span>
        </div>
        <p className="mb-4 text-xs text-stone-600">
          How each clinical feature contributed to this prediction
        </p>

        {riskFactors.length > 0 && (
          <div className="mb-5">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-red-400/60">
              Risk Factors
            </p>
            <div className="divide-y divide-stone-800/40">
              {riskFactors.map((f) => (
                <FeatureRow key={f.name} {...f} />
              ))}
            </div>
          </div>
        )}

        {protectiveFactors.length > 0 && (
          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-400/60">
              Protective Factors
            </p>
            <div className="divide-y divide-stone-800/40">
              {protectiveFactors.map((f) => (
                <FeatureRow key={f.name} {...f} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="rounded-2xl border border-stone-800/60 bg-stone-900/40 p-6">
        <h3 className="mb-3 text-sm font-medium text-stone-200">
          Clinical Summary
        </h3>
        <p className="whitespace-pre-line text-sm leading-relaxed text-stone-400">
          {result.summary}
        </p>
      </div>

      {/* Recommendations */}
      <div className="rounded-2xl border border-stone-800/60 bg-stone-900/40 p-6">
        <h3 className="mb-4 text-sm font-medium text-stone-200">
          Recommendations
        </h3>
        <ol className="space-y-3">
          {result.recommendations.map((rec, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm text-stone-400"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-stone-800 text-[11px] font-medium text-stone-500">
                {i + 1}
              </span>
              <span className="leading-relaxed">{rec}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Disclaimer */}
      <div className="rounded-xl border border-amber-500/10 bg-amber-950/20 px-5 py-3">
        <p className="text-[11px] leading-relaxed text-amber-500/60">
          Educational demo for XAI in heart disease prediction (Master Thesis by
          Ankit Kumar Singh, VIT Bhopal). Not a substitute for professional
          medical advice, diagnosis, or treatment.
        </p>
      </div>
    </div>
  );
}
